import { db } from "@/db";
import { episodes, plays, shows } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(req: NextRequest) {
  try {
    // Fetch Metadata is set by modern browsers and survives hosting proxies that
    // rewrite Host/Origin details. Keep a direct-host fallback for older clients.
    const fetchSite = req.headers.get("sec-fetch-site");
    const candidateHosts = new Set(
      [
        req.headers.get("x-forwarded-host"),
        req.headers.get("host"),
        req.nextUrl.host,
      ]
        .flatMap((value) => (value ?? "").split(","))
        .map((value) => value.trim().toLowerCase())
        .filter(Boolean),
    );

    let originMatchesHost = false;
    try {
      const parsedOrigin = new URL(req.headers.get("origin") ?? "");
      originMatchesHost = candidateHosts.has(parsedOrigin.host.toLowerCase());
    } catch {
      originMatchesHost = false;
    }

    if (fetchSite !== "same-origin" && !originMatchesHost) {
      return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
    }

    const contentType = req.headers.get("content-type") ?? "";
    const contentLength = Number(req.headers.get("content-length") ?? "0");
    if (!contentType.startsWith("application/json") || contentLength > 512) {
      return Response.json({ ok: false, error: "invalid request" }, { status: 415 });
    }

    const body = (await req.json()) as { episodeId?: unknown };
    const episodeId = body?.episodeId;
    if (typeof episodeId !== "string" || !UUID.test(episodeId)) {
      return Response.json({ ok: false, error: "invalid episode" }, { status: 400 });
    }

    const [episode] = await db
      .select({ id: episodes.id })
      .from(episodes)
      .innerJoin(shows, eq(episodes.showId, shows.id))
      .where(and(eq(episodes.id, episodeId), eq(shows.status, "live")))
      .limit(1);

    if (!episode) {
      return Response.json({ ok: false, error: "unknown episode" }, { status: 404 });
    }

    await db.insert(plays).values({ episodeId });
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(plays)
      .where(eq(plays.episodeId, episodeId));

    return Response.json(
      { ok: true, count },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
