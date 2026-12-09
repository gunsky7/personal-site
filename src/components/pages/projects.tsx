import { ProjectCard } from "@/components/cards";
import { PageHeader } from "@/components/page-header";
import { dictionary, type Locale } from "@/content/dictionary";

const githubUrl = "https://github.com/gunsky7";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const projects = dictionary[locale].projects;

  return (
    <>
      <PageHeader header={projects.header} />

      <section className="container-content pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.items.map((project) => (
            <ProjectCard key={project.title} project={project} headingLevel={2} />
          ))}
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex font-mono text-[14px] text-accent transition-colors hover:text-accent-soft"
        >
          {projects.moreOnGithub}
        </a>
      </section>
    </>
  );
}
