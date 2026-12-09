import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "ghost" | "light";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent text-bg hover:bg-accent-soft",
  ghost: "border border-hairline text-text hover:border-text-subtle hover:bg-surface",
  light: "bg-text text-bg hover:bg-accent-soft",
};

export function buttonClassName(variant: ButtonVariant = "primary", className = "") {
  return `inline-flex h-11 items-center justify-center rounded-pill px-6 text-[15px] font-semibold transition-colors ${buttonStyles[variant]} ${className}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClassName(variant, className)}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-eyebrow uppercase tracking-eyebrow text-accent ${className}`}>
      {children}
    </p>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-pill border border-hairline bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-card border border-hairline bg-surface p-7 ${className}`}>
      {children}
    </div>
  );
}
