import { PageHeader } from "@/components/page-header";
import { Eyebrow, Pill } from "@/components/ui";
import { dictionary, type Locale, type Role } from "@/content/dictionary";

function TimelineNode({ current }: { current?: boolean }) {
  return (
    <span
      className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ${current ? "bg-accent" : "border border-text-subtle bg-hairline"
        }`}
      aria-hidden
    />
  );
}

function RoleBody({ role }: { role: Role }) {
  return (
    <>
      <p className="font-mono text-[13px] text-text-subtle">{role.period}</p>
      <h3 className="mt-2 text-[20px] font-bold leading-snug">{role.title}</h3>
      <p className="mt-1 text-[15px] text-text-mute">{role.company}</p>
      {role.points.length > 0 ? (
        <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-text-mute">
          {role.points.map((point) => (
            <li key={point} className="pl-4 relative before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-text-subtle">
              {point}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const about = dictionary[locale].about;
  const experience = about.experience;

  return (
    <>
      <PageHeader header={about.header} />

      <section className="container-content pb-20">
        <div className="max-w-3xl space-y-5 text-[17px] leading-relaxed text-text-mute">
          <p className="font-mono text-[14px] text-accent">{about.opening}</p>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="container-content pb-20">
        <Eyebrow>{about.skills.eyebrow}</Eyebrow>
        <h2 className="mt-4 text-section-title font-bold tracking-[-0.01em]">
          {about.skills.title}
        </h2>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {about.skills.groups.map((group) => (
            <div key={group.label}>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-text-subtle">
                {group.label}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Pill>{item}</Pill>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-content pb-20">
        <Eyebrow>{experience.eyebrow}</Eyebrow>
        <h2 className="mt-4 text-section-title font-bold tracking-[-0.01em]">
          {experience.title}
        </h2>

        <ol className="mt-10 border-l border-hairline">
          {experience.roles.map((role) => (
            <li key={`${role.company}-${role.period}`} className="relative pb-10 pl-8 last:pb-0">
              <TimelineNode current={role.current} />
              <RoleBody role={role} />
            </li>
          ))}
          <li className="relative pl-8">
            <TimelineNode />
            <p className="font-mono text-[13px] text-text-subtle">{experience.educationLabel}</p>
            <h3 className="mt-2 text-[20px] font-bold leading-snug">{experience.education.title}</h3>
            <p className="mt-1 text-[15px] text-text-mute">
              {experience.education.company} · {experience.education.period}
            </p>
          </li>
        </ol>
      </section>

      <section className="container-content pb-24">
        <Eyebrow>{about.beyondWork.eyebrow}</Eyebrow>
        <h2 className="mt-4 text-section-title font-bold tracking-[-0.01em]">
          {about.beyondWork.title}
        </h2>
        <figure className="mt-8 max-w-3xl rounded-card border border-hairline bg-surface px-6 py-5">
          <blockquote className="space-y-3">
            <p
              dir="rtl"
              lang="ar"
              className="text-right text-[22px] leading-loose text-text"
            >
              {about.beyondWork.quote.arabic}
            </p>
            <p className="text-[15px] italic leading-relaxed text-text-mute">
              &ldquo;{about.beyondWork.quote.translation}&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-3 font-mono text-[12px] text-accent">
            — {about.beyondWork.quote.source}
          </figcaption>
        </figure>
        <div className="mt-8 max-w-3xl space-y-5 text-[17px] leading-relaxed text-text-mute">
          {about.beyondWork.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </>
  );
}
