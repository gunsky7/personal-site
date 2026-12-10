import type { Metadata, Viewport } from "next";
import { dictionary, type Locale, type Page } from "@/content/dictionary";
import { href } from "@/content/routes";

export const siteUrl = "https://gunawansaleh.my.id";
export const siteName = "Gunawan Saleh";

export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Gunawan Saleh — Senior Software Engineer",
};

export const rootViewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dictionary[locale].meta.home.title,
      template: `%s`,
    },
    description: dictionary[locale].meta.home.description,
    alternates: {
      canonical: href(locale, "home"),
      languages: { en: href("en", "home"), id: href("id", "home") },
    },
    openGraph: {
      type: "website",
      siteName,
      url: href(locale, "home"),
      locale: locale === "en" ? "en_US" : "id_ID",
      title: dictionary[locale].meta.home.title,
      description: dictionary[locale].meta.home.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary[locale].meta.home.title,
      description: dictionary[locale].meta.home.description,
      images: [ogImage.url],
    },
  };
}

export function pageMetadata(locale: Locale, page: Page): Metadata {
  const { title, description } = dictionary[locale].meta[page];

  return {
    title,
    description,
    alternates: {
      canonical: href(locale, page),
      languages: { en: href("en", page), id: href("id", page) },
    },
    openGraph: {
      type: "website",
      siteName,
      url: href(locale, page),
      locale: locale === "en" ? "en_US" : "id_ID",
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
