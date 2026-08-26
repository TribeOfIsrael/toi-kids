import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/** status: "live" shows appear everywhere for kids; "pending" waits in the grown-ups' review shelf. */
export const shows = pgTable("shows", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  creator: text("creator").notNull(),
  channelUrl: text("channel_url").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull().default("sing"),
  accent: text("accent").notNull().default("#FF6B6B"),
  ageMin: integer("age_min").notNull().default(2),
  ageMax: integer("age_max").notNull().default(6),
  featured: boolean("featured").notNull().default(false),
  status: text("status").notNull().default("live"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const episodes = pgTable("episodes", {
  id: uuid("id").primaryKey().defaultRandom(),
  showId: uuid("show_id")
    .notNull()
    .references(() => shows.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  originalTitle: text("original_title").notNull(),
  youtubeId: text("youtube_id").notNull(),
  category: text("category").notNull().default("sing"),
  position: serial("position"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const plays = pgTable("plays", {
  id: uuid("id").primaryKey().defaultRandom(),
  episodeId: uuid("episode_id")
    .notNull()
    .references(() => episodes.id, { onDelete: "cascade" }),
  playedAt: timestamp("played_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Show = typeof shows.$inferSelect;
export type Episode = typeof episodes.$inferSelect;
export type Play = typeof plays.$inferSelect;
