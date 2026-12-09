import type { Locale, Page } from "./dictionary";

const pagePaths: Record<Page, string> = {
  home: "/",
  about: "/about",
  projects: "/projects",
  contact: "/contact",
};

export const navPages = ["about", "projects", "contact"] as const;
export type NavPage = (typeof navPages)[number];

export function href(locale: Locale, page: Page): string {
  const path = pagePaths[page];
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}
