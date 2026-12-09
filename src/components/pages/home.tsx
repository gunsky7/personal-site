import Link from "next/link";
import { ProjectCard, TerminalCard } from "@/components/cards";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { dictionary, type Locale } from "@/content/dictionary";
import { href } from "@/content/routes";

export function HomePage({ locale }: { locale: Locale }) {
  const { home } = dictionary[locale];
  const hero = home.hero;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div
          className="glow pointer-events-none absolute left-[0%] top-[10%] -z-10 h-[560px] w-[760px]"
          aria-hidden
        />
        <div className="container-content relative grid gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:py-28">
          <div>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-display font-bold leading-[1.05] tracking-[-0.03em]">
              {hero.name}
            </h1>
            <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-text-mute">
              {hero.tagline}
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-text-mute/90">
              {hero.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={href(locale, "projects")}>{hero.primaryCta}</ButtonLink>
              <ButtonLink href={href(locale, "contact")} variant="ghost">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-text-subtle">
              {hero.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <TerminalCard title={hero.terminal.title} lines={hero.terminal.lines} />
        </div>
      </section>

      <section className="container-content pb-20">
        <Eyebrow>{home.impact.eyebrow}</Eyebrow>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.impact.items.map((item) => (
            <div
              key={item.label}
              className="rounded-card border border-hairline bg-surface p-6"
            >
              <p className="font-mono text-[26px] font-semibold tracking-[-0.02em] text-accent">
                {item.value}
              </p>
              <p className="mt-2 text-[15px] font-semibold text-text">{item.label}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-text-mute">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-content pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-mono text-eyebrow uppercase tracking-eyebrow text-accent">
            {home.selectedWork.eyebrow}
          </h2>
          <Link
            href={href(locale, "projects")}
            className="font-mono text-[13px] text-text-mute transition-colors hover:text-accent"
          >
            {home.selectedWork.allProjects}
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {home.selectedWork.items.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
