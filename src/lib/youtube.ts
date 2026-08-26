export function thumbUrl(youtubeId: string, quality: "hq" | "mq" | "maxres" = "hq") {
  const map = { hq: "hqdefault.jpg", mq: "mqdefault.jpg", maxres: "maxresdefault.jpg" } as const;
  return `https://i.ytimg.com/vi/${youtubeId}/${map[quality]}`;
}

export function watchOnYoutubeUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}

/** Extracts a YouTube video id from watch / share / shorts / embed urls. */
export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const m = url.pathname.match(/^\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
      if (m) return m[2];
    }
  } catch {
    /* not a url */
  }
  return null;
}

/** Server-only: resolve a video's official title + author via YouTube oEmbed (no API key needed). */
export async function fetchOEmbed(videoId: string) {
  const res = await fetch(
    `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
    { next: { revalidate: 86400 } },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { title?: string; author_name?: string };
  return { title: data.title ?? null, author: data.author_name ?? null };
}
