import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CalendarHeart, Gift, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Marquee } from "@/components/Marquee";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Giftery",
  description:
    "Giftery is a Sri Lankan gifting brand based in Malabe, Colombo, making branded pouches, bags and gift items for corporate events, staff appreciation and client gifts.",
  alternates: { canonical: "/about" },
};

const offers = [
  { icon: Gift, text: "Corporate and promotional gifts with your logo" },
  { icon: ShoppingBag, text: "Makeup and multipurpose pouches" },
  { icon: CalendarHeart, text: "Seasonal gift offers (Christmas, Avurudu, Valentine's and more)" },
  { icon: Building2, text: "Bulk orders for companies, schools and events" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            About <em className="text-gradient font-normal">Giftery</em>
          </>
        }
        intro="Giftery is a Sri Lankan gifting brand based in Malabe, Colombo. We help businesses and individuals turn everyday gifts into lasting impressions, with branded pouches, bags and gift items made for corporate events, staff appreciation, client gifts and special occasions."
        image="/images/pouch-grey-printed.jpg"
        imageAlt="A printed corporate pouch in front of a full batch of orders"
      />

      {/* Story + images */}
      <section className="container-x pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
                <Image src="/images/pouch-red-branded.jpg" alt="Red branded pouch" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="mt-12 space-y-4">
                <div className="relative aspect-square overflow-hidden rounded-[2rem]">
                  <Image src="/images/pouch-navy-embossed-bulk.jpg" alt="Navy embossed pouches" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <div className="rounded-[2rem] bg-brand-500 p-6 text-white">
                  <p className="font-display text-4xl leading-none">
                    <CountUp to={11000} suffix="+" />
                  </p>
                  <p className="mt-2 text-sm text-white/85">orders delivered across the island</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Made by our own team</span>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-light sm:text-5xl">
              Every order, <em className="text-brand-600">handled with care.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Since we started, we&apos;ve served more than 10,000 customers and delivered over 11,000 orders across the
              island. Every order is handled by our own team, from design and branding through to packing and delivery.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {site.stats.map((s) => (
                <div key={s.label} className="card px-4 py-5 text-center">
                  <p className="font-display text-2xl sm:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee dark />

      {/* What we offer */}
      <section className="container-x py-24">
        <Reveal>
          <span className="eyebrow">What we offer</span>
          <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] font-light sm:text-5xl">
            Gifts for every <em className="text-brand-600">occasion.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map(({ icon: Icon, text }, i) => (
            <Reveal key={text} delay={i * 0.08}>
              <div className="group card h-full p-7 transition duration-500 hover:-translate-y-1.5">
                <span className="font-display text-sm text-brand-600">0{i + 1}</span>
                <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="mt-6 font-display text-xl leading-snug">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-500 px-7 py-16 text-white sm:px-14 sm:py-20">
            <div className="grain absolute inset-0 opacity-10" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-white/15 blur-2xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">Our promise</p>
                <p className="mt-4 font-display text-4xl leading-[1.1] font-light sm:text-5xl">
                  Quality products, honest pricing and <em>on-time delivery.</em>
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link href="/products" className="btn bg-white text-ink hover:-translate-y-0.5 hover:bg-cream">
                  Browse products <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
