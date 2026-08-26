"use server";

import { db } from "@/db";
import { episodes, shows } from "@/db/schema";
import { CATEGORY_ORDER, CategoryKey } from "@/lib/catalog";
import {
  fetchChannelFeed,
  isRegularVideoTitle,
  resolveChannelId,
  tidyTitle,
} from "@/lib/channel";
import { extractYouTubeId, fetchOEmbed } from "@/lib/youtube";
import { requireAdmin } from "@/lib/admin-auth";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export type AddVideoState = {
  status: "idle" | "ok" | "error";
  message: string;
  videoTitle?: string;
};

export type AddChannelState = {
  status: "idle" | "ok" | "error";
  message: string;
  channelTitle?: string;
  imported?: number;
};

const ACCENTS = [
  "#FF6B6B", "#2EC4B6", "#8467E8", "#FF8FAB", "#4DA8F5",
  "#FF9F45", "#6FBF44", "#D2649A", "#2F6FED", "#FFC93C",
];

function cleanTitle(title: string) {
  return title
    .replace(/#\w+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 90);
}

function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "channel"
  );
}

function revalidateAll(slug?: string) {
  revalidatePath("/");
  revalidatePath("/shows");
  revalidatePath("/search");
  revalidatePath("/grown-ups");
  if (slug) revalidatePath(`/shows/${slug}`);
}

export async function addVideoAction(
  _prev: AddVideoState,
  formData: FormData,
): Promise<AddVideoState> {
  await requireAdmin();
  const url = String(formData.get("url") ?? "");
  const showId = String(formData.get("showId") ?? "");
  const category = String(formData.get("category") ?? "sing");

  const youtubeId = extractYouTubeId(url);
  if (!youtubeId) {
    return {
      status: "error",
      message: "That link doesn't look like a YouTube video. Try a youtube.com or youtu.be link.",
    };
  }

  const [show] = await db.select().from(shows).where(eq(shows.id, showId)).limit(1);
  if (!show) {
    return { status: "error", message: "Pick which channel on the shelf this belongs to." };
  }

  const [dup] = await db
    .select({ title: episodes.title })
    .from(episodes)
    .where(eq(episodes.youtubeId, youtubeId))
    .limit(1);
  if (dup) {
    return {
      status: "error",
      message: `Good news — that's already on the shelf as “${dup.title}”.`,
    };
  }

  const meta = await fetchOEmbed(youtubeId);
  if (!meta?.title) {
    return {
      status: "error",
      message: "YouTube couldn't find that video (it may be private or deleted).",
    };
  }

  const safeCategory = (CATEGORY_ORDER as string[]).includes(category)
    ? (category as CategoryKey)
    : (show.category as CategoryKey);

  const title = cleanTitle(meta.title) || meta.title.slice(0, 90);

  await db.insert(episodes).values({
    showId: show.id,
    title,
    originalTitle: meta.title.slice(0, 300),
    youtubeId,
    category: safeCategory,
  });

  revalidateAll(show.slug);

  return {
    status: "ok",
    message: `Added to the ${show.title} shelf using its official YouTube upload.`,
    videoTitle: title,
  };
}

export async function addChannelAction(
  _prev: AddChannelState,
  formData: FormData,
): Promise<AddChannelState> {
  await requireAdmin();
  const input = String(formData.get("url") ?? "").trim();
  const category = String(formData.get("category") ?? "sing");
  const ageMinRaw = parseInt(String(formData.get("ageMin") ?? "2"), 10);
  const ageMaxRaw = parseInt(String(formData.get("ageMax") ?? "6"), 10);
  const ageMin = Number.isFinite(ageMinRaw) ? Math.min(Math.max(ageMinRaw, 0), 12) : 2;
  const ageMax = Number.isFinite(ageMaxRaw)
    ? Math.min(Math.max(ageMaxRaw, ageMin), 12)
    : Math.max(ageMin, 6);

  if (!input) {
    return { status: "error", message: "Paste a channel link, @handle, or any video from that channel." };
  }

  const channelId = await resolveChannelId(input);
  if (!channelId) {
    return {
      status: "error",
      message: "I couldn't find a YouTube channel from that link. Try the channel's page URL or one of its videos.",
    };
  }

  const channelUrl = `https://www.youtube.com/channel/${channelId}`;
  const [existing] = await db
    .select({ title: shows.title })
    .from(shows)
    .where(eq(shows.channelUrl, channelUrl))
    .limit(1);
  if (existing) {
    return { status: "error", message: `${existing.title} is already on TOI Kids.` };
  }

  const feed = await fetchChannelFeed(channelId);
  if (!feed || feed.entries.length === 0) {
    return {
      status: "error",
      message: "Found the channel, but its upload feed looks empty. Pick a channel with videos.",
    };
  }

  const regular = feed.entries.filter((e) => isRegularVideoTitle(e.title)).slice(0, 8);
  if (regular.length === 0) {
    return {
      status: "error",
      message: "That channel's recent uploads are all livestreams or premieres, which don't embed well.",
    };
  }

  const safeCategory = (CATEGORY_ORDER as string[]).includes(category)
    ? (category as CategoryKey)
    : "sing";

  // Unique slug
  const baseSlug = slugify(feed.title);
  let slug = baseSlug;
  for (let i = 2; ; i++) {
    const [conflict] = await db
      .select({ id: shows.id })
      .from(shows)
      .where(eq(shows.slug, slug))
      .limit(1);
    if (!conflict) break;
    slug = `${baseSlug}-${i}`;
  }

  const accent = ACCENTS[(feed.title.length + regular.length) % ACCENTS.length];

  const [inserted] = await db
    .insert(shows)
    .values({
      slug,
      title: feed.title.replace(/\s*-\s*YouTube\s*$/i, "").slice(0, 60),
      creator: feed.title.slice(0, 120),
      channelUrl,
      description:
        "Fresh from YouTube and waiting in the review shelf. Watch a few episodes as a grown-up, then flip it live for the kids.",
      category: safeCategory,
      accent,
      ageMin,
      ageMax,
      status: "pending",
    })
    .returning();

  let imported = 0;
  for (const entry of regular) {
    const [dup] = await db
      .select({ id: episodes.id })
      .from(episodes)
      .where(eq(episodes.youtubeId, entry.youtubeId))
      .limit(1);
    if (dup) continue;
    await db.insert(episodes).values({
      showId: inserted.id,
      title: tidyTitle(entry.title),
      originalTitle: entry.title.slice(0, 300),
      youtubeId: entry.youtubeId,
      category: safeCategory,
    });
    imported++;
  }

  revalidateAll();

  return {
    status: "ok",
    message:
      "It's on the review shelf below — watch a couple of episodes, then press “Make live” so the kids can see it.",
    channelTitle: feed.title,
    imported,
  };
}

export async function setShowLiveAction(formData: FormData) {
  await requireAdmin();
  const showId = String(formData.get("showId") ?? "");
  const [show] = await db.select().from(shows).where(eq(shows.id, showId)).limit(1);
  if (!show) return;
  await db.update(shows).set({ status: "live" }).where(eq(shows.id, showId));
  revalidateAll(show.slug);
}

export async function removeShowAction(formData: FormData) {
  await requireAdmin();
  const showId = String(formData.get("showId") ?? "");
  await db.delete(shows).where(eq(shows.id, showId));
  revalidateAll();
}
