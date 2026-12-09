import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { PageHeader } from "@/components/page-header";
import { Eyebrow } from "@/components/ui";
import { dictionary, type Locale } from "@/content/dictionary";

export function ContactPage({ locale }: { locale: Locale }) {
  const contact = dictionary[locale].contact;
  const emailMethod = contact.methods[0];

  return (
    <>
      <PageHeader header={contact.header} />

      <section className="container-wide grid gap-14 pb-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>{contact.methodsLabel}</Eyebrow>
          <ul className="mt-6 space-y-5">
            {contact.methods.map((method) => (
              <li key={method.label}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-subtle">
                  {method.label}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={method.href}
                    className="inline-block text-[16px] text-text-mute transition-colors hover:text-accent"
                    {...(method.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {method.value}
                  </a>
                  {method.href.startsWith("mailto:") ? (
                    <CopyButton
                      value={method.value}
                      copyLabel={contact.copyEmail.copy}
                      copiedLabel={contact.copyEmail.copied}
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm
          copy={contact.form}
          mailSubject={contact.mailSubject}
          to={emailMethod.value}
        />
      </section>
    </>
  );
}
