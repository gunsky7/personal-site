import type { ReactNode } from "react";
import "@/app/globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { rootMetadata, rootViewport } from "@/lib/metadata";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteChrome locale="en">{children}</SiteChrome>;
}
