export const siteConfig = {
  name: "LifeMap",
  title: "LifeMap — your memories, strung into a story",
  description:
    "A private scrapbook for the places and people that matter. Pin memories on a map, thread them into a story, replay the journey, and send postcards to friends.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  keywords: [
    "memory journal",
    "private scrapbook",
    "travel memories map",
    "journey replay",
    "digital postcards",
    "family memories",
    "shared boards",
  ],
  authors: [{ name: "LifeMap" }],
  creator: "LifeMap",
  twitter: "@lifemap",
  themeColor: "#c9b08a",
  dashboardNav: [
    { href: "/dashboard", label: "Home", icon: "🏠" },
    { href: "/boards", label: "Boards", icon: "📒" },
    { href: "/memories", label: "Memories", icon: "🗺️" },
    { href: "/postcards", label: "Postcards", icon: "💌" },
    { href: "/universe", label: "Universe", icon: "🪐" },
  ],
  protectedPaths: ["/dashboard", "/boards", "/memories", "/postcards", "/universe", "/settings"],
  publicPaths: ["/", "/login", "/signup", "/demo"],
} as const;

export type SiteConfig = typeof siteConfig;
