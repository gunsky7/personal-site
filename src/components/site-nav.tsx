"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dictionary, type Locale } from "@/content/dictionary";
import { href, navPages } from "@/content/routes";
import { LanguageSwitcher } from "./language-switcher";
import { ButtonLink } from "./ui";

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteNav({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const pathname = normalizePath(usePathname() ?? "/");

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg/85 backdrop-blur">
      <div className="container-wide flex h-[72px] items-center justify-between">
        <Link href={href(locale, "home")} className="text-[16px] font-semibold tracking-[-0.01em]">
          {copy.home.hero.name}
        </Link>

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {navPages.map((page) => {
              const target = href(locale, page);
              const isActive = pathname === normalizePath(target);
              return (
                <Link
                  key={page}
                  href={target}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[16px] font-semibold transition-colors ${
                    isActive ? "text-accent" : "text-text-mute hover:text-text"
                  }`}
                >
                  {copy.nav[page]}
                </Link>
              );
            })}
          </nav>

          <div className="hidden h-4 w-px bg-hairline lg:block" aria-hidden />

          <div className="flex items-center gap-4">
            <LanguageSwitcher locale={locale} />
            <span className="hidden lg:block">
              <ButtonLink href={href(locale, "contact")} className="px-5">
                {copy.nav.cta}
              </ButtonLink>
            </span>
          </div>
        </div>
      </div>

      <nav
        className="container-wide flex gap-5 overflow-x-auto border-t border-hairline py-3 lg:hidden"
        aria-label="Main"
      >
        {navPages.map((page) => {
          const target = href(locale, page);
          const isActive = pathname === normalizePath(target);
          return (
            <Link
              key={page}
              href={target}
              aria-current={isActive ? "page" : undefined}
              className={`whitespace-nowrap text-[15px] font-semibold transition-colors ${
                isActive ? "text-accent" : "text-text-mute hover:text-text"
              }`}
            >
              {copy.nav[page]}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
