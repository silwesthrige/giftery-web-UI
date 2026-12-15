import Image from "next/image";
import type { ReactNode } from "react";

/** Header band used on inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[30rem] w-[30rem] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-40 h-80 w-80 rounded-full bg-brand-100 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] font-light tracking-tight sm:text-7xl">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/20 lg:rotate-2">
              <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
