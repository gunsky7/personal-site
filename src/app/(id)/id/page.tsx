import { HomePage } from "@/components/pages/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("id", "home");

export default function Page() {
  return <HomePage locale="id" />;
}
