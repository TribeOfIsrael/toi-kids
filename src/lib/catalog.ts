import {
  BookOpen,
  LucideIcon,
  MoonStar,
  Music,
  Shapes,
  Telescope,
} from "lucide-react";

export type CategoryKey = "sing" | "learn" | "explore" | "stories" | "calm";

export const CATEGORY_META: Record<
  CategoryKey,
  { label: string; tagline: string; icon: LucideIcon; color: string; soft: string }
> = {
  sing: {
    label: "Sing-Along",
    tagline: "Songs to belt out at the top of tiny lungs.",
    icon: Music,
    color: "#FF6B6B",
    soft: "#FFE3E0",
  },
  learn: {
    label: "Smart Cookies",
    tagline: "ABCs, 123s and big little lessons.",
    icon: Shapes,
    color: "#8467E8",
    soft: "#E9E3FF",
  },
  explore: {
    label: "Curious Club",
    tagline: "Trains, space, science and why-things.",
    icon: Telescope,
    color: "#2EC4B6",
    soft: "#DDF6F3",
  },
  stories: {
    label: "Story Corner",
    tagline: "Adventures with the friendliest characters.",
    icon: BookOpen,
    color: "#4DA8F5",
    soft: "#DEEEFF",
  },
  calm: {
    label: "Wind-Down",
    tagline: "Slow, gentle and ready for bed.",
    icon: MoonStar,
    color: "#5B5F97",
    soft: "#E4E5F3",
  },
};

export const CATEGORY_ORDER: CategoryKey[] = [
  "sing",
  "learn",
  "explore",
  "stories",
  "calm",
];

export function categoryMeta(key: string) {
  return CATEGORY_META[(key as CategoryKey)] ?? CATEGORY_META.sing;
}

export function ageLabel(min: number, max: number) {
  if (min <= 1 && max <= 4) return "Tots";
  if (min >= 3) return "Kids " + min + "-" + max;
  return "Ages " + min + "-" + max;
}
