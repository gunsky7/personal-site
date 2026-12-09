import Link from "next/link";
import "./globals.css";

export default function NotFound() {
  return (
    <main className="container-content flex min-h-screen flex-col justify-center py-24">
      <p className="font-mono text-eyebrow uppercase tracking-eyebrow text-accent">404</p>
      <h1 className="mt-5 text-page-title font-bold tracking-[-0.02em]">Page not found</h1>
      <p className="mt-4 text-[16px] text-text-mute">Halaman tidak ditemukan.</p>
      <Link href="/" className="mt-8 font-mono text-[14px] text-accent hover:text-accent-soft">
        ← gunawansaleh.my.id
      </Link>
    </main>
  );
}
