import type { ReactNode } from "react";
import type { Locale } from "@/content/dictionary";
import { inter, jetbrainsMono } from "@/lib/fonts";

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg font-sans text-text antialiased">{children}</body>
    </html>
  );
}
