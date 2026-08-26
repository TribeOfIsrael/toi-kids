import { extractYouTubeId } from "@/lib/youtube";

/** Server-only helpers for resolving a YouTube channel from any kind of link. */

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

const ALLOWED_YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
]);

function isAllowedYouTubeUrl(url: URL) {
  return url.protocol === "https:" && ALLOWED_YOUTUBE_HOSTS.has(url.hostname.toLowerCase());
}

/** Follow canonical YouTube redirects without ever following a redirect off YouTube. */
async function fetchYouTubePage(initial: URL): Promise<Response | null> {
  let current = initial;

  for (let redirectCount = 0; redirectCount <= 3; redirectCount++) {
    if (!isAllowedYouTubeUrl(current)) return null;

    const response = await fetch(current, {
      headers: { "User-Agent": UA },
      cache: "no-store",
      redirect: "manual",
    });

    if (response.status < 300 || response.status >= 400) return response;

    const location = response.headers.get("location");
    if (!location) return null;
    current = new URL(location, current);
  }

  return null;
}

export function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

export type FeedEntry = { youtubeId: string; title: string };

export type ChannelInfo = {
  channelId: string;
  title: string;
  entries: FeedEntry[];
};

/** Resolve any input (channel page, @handle, /user/x, /channel/UC…, raw UC id, or a video link) to a UC id. */
export async function resolveChannelId(input: string, depth = 0): Promise<string | null> {
  const raw = input.trim();
  if (!raw) return null;
  if (/^UC[\w-]{22}$/.test(raw)) return raw;

  // If it's a video link, hop to the channel via oEmbed's author_url.
  if (depth === 0) {
    const vid = extractYouTubeId(raw);
    if (vid) {
      const authorUrl = await fetchOEmbedWrap(vid);
      if (authorUrl) return resolveChannelId(authorUrl, 1);
    }
  }

  const match = raw.match(/channel\/(UC[\w-]{22})/);
  if (match) return match[1];

  // Normalise to a fetchable channel page URL, then restrict requests to YouTube.
  let url = raw;
  if (/^@[\w.-]+$/.test(raw)) url = `https://www.youtube.com/${raw}`;
  if (!/^https?:\/\//i.test(url)) url = `https://www.youtube.com/${url.replace(/^\/+/, "")}`;

  try {
    const parsed = new URL(url);
    if (!isAllowedYouTubeUrl(parsed)) return null;

    const res = await fetchYouTubePage(parsed);
    if (!res?.ok) return null;
    const html = await res.text();
    // Most reliable first: the page's canonical/og channel URL.
    const canonical =
      html.match(/rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})/) ??
      html.match(/og:url" content="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})/);
    if (canonical) return canonical[1];
    // Then embedded JSON (plain or escaped-inside-strings).
    const ext = html.match(/externalId\\?":\\?"(UC[\w-]{22})/);
    if (ext) return ext[1];
    const cid = html.match(/channelId\\?":\\?"(UC[\w-]{22})/);
    if (cid) return cid[1];
    const link = html.match(/youtube\.com\/channel\/(UC[\w-]{22})/);
    if (link) return link[1];
  } catch {
    return null;
  }
  return null;
}

async function fetchOEmbedWrap(videoId: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { author_url?: string };
    return data.author_url ?? null;
  } catch {
    return null;
  }
}

/** Fetch a channel's latest uploads via the public feed (no API key needed). */
export async function fetchChannelFeed(channelId: string): Promise<ChannelInfo | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const xml = await res.text();

    const channelTitle = decodeEntities(
      xml.match(/<title>([^<]+)<\/title>/)?.[1] ?? "New channel",
    );

    const entries: FeedEntry[] = xml
      .split("<entry>")
      .slice(1)
      .map((chunk) => {
        const youtubeId = chunk.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
        const title = chunk.match(/<title>([^<]+)<\/title>/)?.[1];
        return youtubeId && title
          ? { youtubeId, title: decodeEntities(title) }
          : null;
      })
      .filter((e): e is FeedEntry => e !== null);

    return { channelId, title: channelTitle, entries };
  } catch {
    return null;
  }
}

/** Skips live streams / premieres which embed poorly. */
export function isRegularVideoTitle(title: string) {
  return !/(\blive\b|en vivo|ao vivo|🔴|premiere)/i.test(title);
}

/** Turn a noisy YouTube title into a clean shelf title. */
export function tidyTitle(title: string) {
  const first = title.split("|")[0];
  const cleaned = (first || title)
    .replace(/#\w+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned.slice(0, 90) || title.slice(0, 90);
}
