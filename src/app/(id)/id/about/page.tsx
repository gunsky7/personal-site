import { AboutPage } from "@/components/pages/about";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("id", "about");

export default function Page() {
  return <AboutPage locale="id" />;
}
