import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";

type Options = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  keywords?: readonly string[];
};

/** Full metadata for a page. Call with no title for the root layout, or with a title for any page. */
export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
  absoluteTitle = false,
  keywords = siteConfig.keywords,
}: Options = {}): Metadata {
  const fullTitle = title ? `${title} · ${siteConfig.name}` : siteConfig.title;
  return {
    metadataBase: new URL(siteConfig.url),
    title: absoluteTitle
      ? { absolute: siteConfig.title }
      : (title ?? { default: siteConfig.title, template: `%s · ${siteConfig.name}` }),
    description,
    applicationName: siteConfig.name,
    keywords: [...keywords],
    authors: [...siteConfig.authors],
    creator: siteConfig.creator,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: siteConfig.twitter,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/** Metadata for signed-in pages: never indexed. */
export const privateMetadata = (title: string, path: string, description?: string) =>
  constructMetadata({ title, path, description, noIndex: true });

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: siteConfig.themeColor,
};
