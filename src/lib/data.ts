import { db } from "@/db";
import { episodes, Episode, plays, Show, shows } from "@/db/schema";
import { and, desc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { CATEGORY_ORDER, CategoryKey } from "@/lib/catalog";

export type ShowWithEpisodes = Show & { episodes: Episode[] };

const isLive = () => eq(shows.status, "live");

export async function getShowsWithEpisodes(includePending = false): Promise<ShowWithEpisodes[]> {
  const allShows = includePending
    ? await db.select().from(shows).orderBy(shows.createdAt)
    : await db.select().from(shows).where(isLive()).orderBy(shows.createdAt);
  const allEpisodes = await db.select().from(episodes).orderBy(episodes.position);
  return allShows.map((show) => ({
    ...show,
    episodes: allEpisodes.filter((e) => e.showId === show.id),
  }));
}

export async function getRowsByCategory() {
  const withEps = await getShowsWithEpisodes();
  return CATEGORY_ORDER.map((key) => ({
    key: key as CategoryKey,
    items: withEps.flatMap((show) =>
      show.episodes.filter((e) => e.category === key).map((episode) => ({ show, episode })),
    ),
  })).filter((row) => row.items.length > 0);
}

export async function getFeaturedShow(): Promise<ShowWithEpisodes | null> {
  const rows = await getShowsWithEpisodes();
  return rows.find((s) => s.featured) ?? rows[0] ?? null;
}

export async function getShowBySlug(slug: string): Promise<ShowWithEpisodes | null> {
  const [show] = await db
    .select()
    .from(shows)
    .where(and(eq(shows.slug, slug), isLive()))
    .limit(1);
  if (!show) return null;
  const eps = await db
    .select()
    .from(episodes)
    .where(eq(episodes.showId, show.id))
    .orderBy(episodes.position);
  return { ...show, episodes: eps };
}

export async function getShowEpisodes(showId: string) {
  return db
    .select()
    .from(episodes)
    .where(eq(episodes.showId, showId))
    .orderBy(episodes.position);
}

export async function getEpisodeWithShow(id: string) {
  const rows = await db
    .select({ episode: episodes, show: shows })
    .from(episodes)
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(and(eq(episodes.id, id), isLive()))
    .limit(1);
  return rows[0] ?? null;
}

/** First episode of a different live show — used to keep the binge going after a finale. */
export async function getNextShowPick(excludeShowId: string) {
  const rows = await getShowsWithEpisodes();
  const candidates = rows.filter((s) => s.id !== excludeShowId && s.episodes.length > 0);
  if (candidates.length === 0) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  return { show: pick, episode: pick.episodes[0] };
}

export async function getUpNext(episodeId: string, showId: string) {
  const sameShow = await db
    .select({ episode: episodes, show: shows })
    .from(episodes)
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(and(eq(episodes.showId, showId), ne(episodes.id, episodeId), isLive()))
    .orderBy(episodes.position)
    .limit(4);
  const others = await db
    .select({ episode: episodes, show: shows })
    .from(episodes)
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(and(ne(episodes.showId, showId), ne(episodes.id, episodeId), isLive()))
    .orderBy(sql`random()`)
    .limit(8);
  return [...sameShow, ...others].slice(0, 8);
}

export async function searchCatalog(q: string) {
  const pattern = `%${q.replace(/[%_]/g, "")}%`;
  return db
    .select({ episode: episodes, show: shows })
    .from(episodes)
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(
      and(
        or(
          ilike(episodes.title, pattern),
          ilike(episodes.originalTitle, pattern),
          ilike(shows.title, pattern),
          ilike(shows.creator, pattern),
        ),
        isLive(),
      ),
    )
    .orderBy(shows.title, episodes.position)
    .limit(60);
}

export async function getPlayCount(episodeId: string) {
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(plays)
    .where(eq(plays.episodeId, episodeId));
  return count;
}

export async function getStats() {
  const [showCount] = await db.select({ count: sql<number>`count(*)::int` }).from(shows).where(isLive());
  const [pendingCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(shows)
    .where(eq(shows.status, "pending"));
  const [episodeCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(episodes)
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(isLive());
  const [playCount] = await db.select({ count: sql<number>`count(*)::int` }).from(plays);
  const recent = await db
    .select({ play: plays, episode: episodes, show: shows })
    .from(plays)
    .innerJoin(episodes, eq(plays.episodeId, episodes.id))
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(isLive())
    .orderBy(desc(plays.playedAt))
    .limit(8);
  const top = await db
    .select({
      id: episodes.id,
      title: episodes.title,
      youtubeId: episodes.youtubeId,
      showTitle: shows.title,
      accent: shows.accent,
      plays: sql<number>`count(${plays.id})::int`,
    })
    .from(plays)
    .innerJoin(episodes, eq(plays.episodeId, episodes.id))
    .innerJoin(shows, eq(episodes.showId, shows.id))
    .where(isLive())
    .groupBy(episodes.id, shows.title, shows.accent)
    .orderBy(sql`count(${plays.id}) desc`)
    .limit(5);
  return {
    shows: showCount.count,
    pending: pendingCount.count,
    episodes: episodeCount.count,
    plays: playCount.count,
    recent,
    top,
  };
}
