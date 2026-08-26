import { resolveChannelId, fetchChannelFeed, isRegularVideoTitle } from "../src/lib/channel";

async function main() {
  for (const link of [
    "https://youtube.com/@twinklelighttales?si=M1bXc63u30Vz91BP",
    "https://youtube.com/@theprofessorpaw?feature=shared",
  ]) {
    const id = await resolveChannelId(link);
    console.log("\n=====", link, "=>", id);
    const feed = id ? await fetchChannelFeed(id) : null;
    if (!feed) { console.log("NO FEED"); continue; }
    console.log("Channel title:", feed.title, "| feed entries:", feed.entries.length);
    for (const e of feed.entries) {
      console.log(`${e.youtubeId} :: ${isRegularVideoTitle(e.title) ? "ok" : "LIVE?" } :: ${e.title}`);
    }
  }
  process.exit(0);
}
main();
