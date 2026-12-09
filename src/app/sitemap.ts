import type { MetadataRoute } from "next";
import { locales, pages } from "@/content/dictionary";
import { href } from "@/content/routes";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

function absoluteUrl(locale: (typeof locales)[number], page: (typeof pages)[number]) {
  const path = href(locale, page);
  return `${siteUrl}${path === "/" ? "/" : `${path}/`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, page),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
      alternates: {
        languages: {
          en: absoluteUrl("en", page),
          id: absoluteUrl("id", page),
        },
      },
    })),
  );
}
