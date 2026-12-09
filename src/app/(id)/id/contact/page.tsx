import { ContactPage } from "@/components/pages/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("id", "contact");

export default function Page() {
  return <ContactPage locale="id" />;
}
