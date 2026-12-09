import type { ProjectCard as ProjectCardCopy } from "@/content/dictionary";
import { Card, Pill } from "./ui";

export function TerminalCard({
  title,
  lines,
}: {
  title: string;
  lines: { command: string; output: string }[];
}) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center gap-2 border-b border-hairline px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-accent-deep" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-soft" aria-hidden />
        <span className="ml-2 font-mono text-[12px] text-text-subtle">{title}</span>
      </div>
      <div className="space-y-4 px-5 py-6">
        {lines.map((line) => (
          <div key={line.command}>
            <p className="font-mono text-[14px] text-text">
              <span className="text-accent">$</span> {line.command}
            </p>
            <p className="mt-1 pl-4 font-mono text-[14px] text-text-mute">{line.output}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ProjectCard({
  project,
  headingLevel = 3,
}: {
  project: ProjectCardCopy;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <Card className="flex min-h-[280px] flex-col">
      <Heading className="text-[22px] font-bold leading-snug tracking-[-0.01em] lg:text-[24px]">
        {project.title}
      </Heading>
      <p className="mt-4 text-[15px] leading-relaxed text-text-mute">{project.blurb}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Pill key={tag}>{tag}</Pill>
        ))}
      </div>
      <p className="mt-auto pt-6 font-mono text-[13px] text-text-subtle">{project.meta}</p>
    </Card>
  );
}
