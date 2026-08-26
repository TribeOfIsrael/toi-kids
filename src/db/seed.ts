import "dotenv/config";
import { db } from "@/db";
import { episodes, plays, shows } from "@/db/schema";

type SeedShow = {
  slug: string;
  title: string;
  creator: string;
  channelUrl: string;
  description: string;
  category: string;
  accent: string;
  ageMin: number;
  ageMax: number;
  featured?: boolean;
  episodes: {
    youtubeId: string;
    title: string;
    originalTitle: string;
    category: string;
  }[];
};

/** Only channels personally approved by the TOI Kids owner belong here. */
const VERIFIED_CATALOG: SeedShow[] = [
  {
    slug: "the-professor-paw",
    title: "The Professor Paw",
    creator: "The Professor Paw",
    channelUrl: "https://www.youtube.com/@theprofessorpaw",
    description:
      "Join the cleverest, kindest pup around for joyful stories and songs about Jesus, faith and friendship — every episode plants one big little lesson.",
    category: "stories",
    accent: "#FF9F45",
    ageMin: 3,
    ageMax: 8,
    featured: true,
    episodes: [
      {
        youtubeId: "B3DEFbccwmg",
        title: "Show Them Jesus",
        originalTitle: "SHOW THEM JESUS || PROFESSOR PAW EP1",
        category: "stories",
      },
      {
        youtubeId: "QeI002Vus8Q",
        title: "The Truth Takes Courage",
        originalTitle: "THE TRUTH TAKES COURAGE || PROFESSOR PAW EP2",
        category: "stories",
      },
      {
        youtubeId: "66VHOlH3las",
        title: "The Helping Hand",
        originalTitle: "THE HELPING HAND || PROFESSOR PAW EP3",
        category: "stories",
      },
      {
        youtubeId: "BfzEMUcDFgc",
        title: "Forgive Like Jesus",
        originalTitle: "FORGIVE LIKE JESUS || PROFESSOR PAW EP4",
        category: "stories",
      },
      {
        youtubeId: "yUjASMeZ9vA",
        title: "When We Pray, We Trust God",
        originalTitle: "WHEN WE PRAY, WE TRUST GOD || PROFESSOR PAW EP5",
        category: "stories",
      },
      {
        youtubeId: "1Y6Xen8irZE",
        title: "Gospel Dance & Sing-Along",
        originalTitle: "A Joyful Gospel Dance & Sing-Along for Kids || Professor Paw EP 6",
        category: "sing",
      },
      {
        youtubeId: "cphww2nLapo",
        title: "Can Jesus Really Be My Friend?",
        originalTitle: "CAN JESUS REALLY BE MY FRIEND? || PROFESSOR PAW EP7",
        category: "stories",
      },
      {
        youtubeId: "fVIwFhLmzxY",
        title: "Praise Jesus! Dance Party",
        originalTitle: "Praise Jesus! — A Joyful Gospel Dance & Sing-Along for Kids",
        category: "sing",
      },
      {
        youtubeId: "TfpcUgN7A40",
        title: "I Love Jesus",
        originalTitle: "I LOVE JESUS || PROFESSOR PAW",
        category: "sing",
      },
    ],
  },
  {
    slug: "twinklelight-tales",
    title: "Twinklelight Tales",
    creator: "Twinklelight Tales",
    channelUrl: "https://www.youtube.com/@twinklelighttales",
    description:
      "Gentle, glowing Bible tales and songs that make the biggest ideas — love, kindness, the whole A-to-Z — twinkle for the littlest hearts.",
    category: "stories",
    accent: "#8467E8",
    ageMin: 2,
    ageMax: 6,
    episodes: [
      {
        youtubeId: "OFyDHOAQly4",
        title: "The Bible A–Z",
        originalTitle: "The Bible A-Z",
        category: "learn",
      },
      {
        youtubeId: "PzZIfju9b94",
        title: "Love One Another",
        originalTitle: "LOVE ONE ANOTHER",
        category: "sing",
      },
    ],
  },
];

async function main() {
  console.log("Resetting and seeding the verified TOI Kids catalog...");

  await db.transaction(async (tx) => {
    await tx.delete(plays);
    await tx.delete(episodes);
    await tx.delete(shows);

    for (const show of VERIFIED_CATALOG) {
      const { episodes: episodeList, ...showData } = show;
      const [inserted] = await tx
        .insert(shows)
        .values({ ...showData, status: "live" })
        .returning();

      await tx.insert(episodes).values(
        episodeList.map((episode) => ({
          ...episode,
          showId: inserted.id,
        })),
      );

      console.log(`  + ${show.title} (${episodeList.length} episodes)`);
    }
  });

  const episodeCount = VERIFIED_CATALOG.reduce(
    (total, show) => total + show.episodes.length,
    0,
  );
  console.log(
    `Done: ${VERIFIED_CATALOG.length} verified shows, ${episodeCount} episodes.`,
  );
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
