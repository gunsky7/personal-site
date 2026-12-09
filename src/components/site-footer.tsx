import Link from "next/link";
import { dictionary, type Locale } from "@/content/dictionary";
import { href, navPages } from "@/content/routes";
import { ButtonLink } from "./ui";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];

  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="container-wide grid gap-14 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
        <div>
          <h2 className="text-section-title font-bold tracking-[-0.01em]">{copy.footer.heading}</h2>
          <ButtonLink href={href(locale, "contact")} variant="light" className="mt-8">
            {copy.footer.cta}
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-subtle">
              {copy.footer.menu}
            </p>
            <ul className="mt-4 space-y-2">
              {navPages.map((page) => (
                <li key={page}>
                  <Link
                    href={href(locale, page)}
                    className="text-[15px] text-text-mute transition-colors hover:text-text"
                  >
                    {copy.nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-subtle">
              {copy.footer.social}
            </p>
            <ul className="mt-4 space-y-2">
              {copy.contact.methods.map((method) => (
                <li key={method.label}>
                  <a
                    href={method.href}
                    className="text-[15px] text-text-mute transition-colors hover:text-text"
                    {...(method.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {method.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-subtle">
              {copy.footer.locationLabel}
            </p>
            <p className="mt-4 text-[15px] text-text-mute">{copy.footer.location}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="container-wide flex items-center justify-end py-6 font-mono text-[13px] text-text-subtle">
          <span>{copy.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
