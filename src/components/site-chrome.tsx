import type { ReactNode } from "react";
import type { Locale } from "@/content/dictionary";
import { RootShell } from "./root-shell";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <RootShell locale={locale}>
      <div className="flex min-h-screen flex-col">
        <SiteNav locale={locale} />
        <main className="flex-1">{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </RootShell>
  );
}
