import type { ReactNode } from "react";
import Link from "next/link";
import { legalNav } from "@/config/site";

/** Shared shell for the policy pages: title band, sticky side nav, readable column. */
export function LegalLayout({
  title,
  updated,
  current,
  children,
}: {
  title: string;
  updated?: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[26rem] w-[26rem] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="container-x relative">
        <span className="eyebrow">Policies</span>
        <h1 className="mt-6 font-display text-5xl leading-[1.02] font-light tracking-tight sm:text-7xl">{title}</h1>
        {updated && <p className="mt-4 text-sm text-muted italic">Last updated: {updated}</p>}

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="card sticky top-28 flex gap-1 overflow-x-auto p-2 lg:flex-col" aria-label="Policies">
              {legalNav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`shrink-0 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    current === n.href ? "bg-brand-500 text-white" : "text-ink/70 hover:bg-cream hover:text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </aside>
          <article className="card prose-legal p-7 sm:p-12 lg:col-span-9">{children}</article>
        </div>
      </div>
    </section>
  );
}
