"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/dictionary";

function withoutTrailingSlash(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = withoutTrailingSlash(usePathname() ?? "/");
  const isIndonesian = pathname === "/id" || pathname.startsWith("/id/");

  const englishPath = isIndonesian ? pathname.replace(/^\/id/, "") || "/" : pathname;
  const indonesianPath = pathname === "/" ? "/id" : isIndonesian ? pathname : `/id${pathname}`;

  const active = "font-semibold text-text";
  const inactive = "font-normal text-text-subtle hover:text-text-mute";

  return (
    <div className="flex items-center gap-1.5 font-mono text-[13px]">
      <Link
        href={englishPath}
        hrefLang="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={locale === "en" ? active : inactive}
      >
        EN
      </Link>
      <span className="text-text-subtle" aria-hidden>
        ·
      </span>
      <Link
        href={indonesianPath}
        hrefLang="id"
        aria-current={locale === "id" ? "true" : undefined}
        className={locale === "id" ? active : inactive}
      >
        ID
      </Link>
    </div>
  );
}
