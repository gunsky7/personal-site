import type { PageHeader as PageHeaderCopy } from "@/content/dictionary";
import { Eyebrow } from "./ui";

export function PageHeader({ header }: { header: PageHeaderCopy }) {
  return (
    <div className="container-content py-16 lg:py-24">
      <Eyebrow>{header.eyebrow}</Eyebrow>
      <h1 className="mt-5 text-page-title font-bold tracking-[-0.02em]">{header.title}</h1>
      {header.lead ? (
        <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-text-mute">{header.lead}</p>
      ) : null}
    </div>
  );
}
