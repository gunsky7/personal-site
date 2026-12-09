import type { ReactNode } from "react";
import "@/app/globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { rootMetadata, rootViewport } from "@/lib/metadata";

export const metadata = rootMetadata("id");
export const viewport = rootViewport;

export default function IndonesianLayout({ children }: { children: ReactNode }) {
  return <SiteChrome locale="id">{children}</SiteChrome>;
}
