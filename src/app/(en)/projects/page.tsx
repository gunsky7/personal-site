import { ProjectsPage } from "@/components/pages/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "projects");

export default function Page() {
  return <ProjectsPage locale="en" />;
}
