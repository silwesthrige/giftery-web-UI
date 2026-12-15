import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Mail,
  Palette,
  PackageCheck,
  Star,
  Truck,
  Users,
} from "lucide-react";
import products from "@/data/products.json";
import { quoteMessage, site, whatsappLink } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Marquee } from "@/components/Marquee";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Gallery } from "@/components/Gallery";
import { ProductCard, type Product } from "@/components/ProductCard";
import { ContactStrip } from "@/components/ContactStrip";
import { WhatsAppIcon } from "@/components/Icons";
import { LocalBusinessJsonLd } from "@/components/JsonLd";

const why = [
  {
    icon: Briefcase,
    title: "Corporate gifting experts",
    text: "Branded gifts for staff, clients, events and promotions.",
  },
  {
    icon: Palette,
    title: "Your logo, your way",
    text: "Custom printing and branding on pouches, bags and gift items.",
  },
  {
    icon: Truck,
    title: "Island-wide delivery",
    text: "We deliver anywhere in Sri Lanka, with cash on delivery.",
  },
  {
    icon: Users,
    title: "Trusted by thousands",
    text: "10,000+ customers and 11,000+ orders delivered.",
  },
];

const gallery = [
  {
    src: "/images/pouch-navy-embossed-bulk.jpg",
    alt: "A bulk order of navy pouches with embossed logos",
    caption: "Embossed logos, bulk order",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/pouch-red-branded.jpg",
    alt: "Red pouch with white logo print",
    caption: "Bold colour, crisp print",
    className: "row-span-2",
  },
  { src: "/images/pouch-grey-printed.jpg", alt: "Grey pouch with full-colour logo print", caption: "Two-tone printed pouch" },
  { src: "/images/pouch-blush-plain.jpg", alt: "Blush pink makeup pouch", caption: "Makeup Pouch, best seller" },
  {
    src: "/images/pouch-blush-branded.jpg",
    alt: "Pink pouch printed with a brand logo and tagline",
    caption: "Full-colour brand print",
    className: "col-span-2 lg:col-span-1",
  },
];

export default function HomePage() {
  const popular = (products as Product[]).slice(0, 3);

  return (
    <>
      <LocalBusinessJsonLd />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute -top-40 -right-20 h-[36rem] w-[36rem] rounded-full bg-brand-200/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-40 h-96 w-96 rounded-full bg-brand-100 blur-3xl" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.035]" />

        <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
                {site.description}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 font-display text-[3.4rem] leading-[0.95] font-light tracking-tight sm:text-7xl xl:text-[5.6rem]">
                Branding made{" "}
                <span className="relative inline-block">
                  <em className="text-gradient pr-2 font-normal">memorable.</em>
                  <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full text-brand-300" aria-hidden="true">
                    <path d="M2 14C60 4 140 2 298 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                Custom corporate gifts, branded pouches and gift packs, delivered across Sri Lanka.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon className="h-4 w-4" />
                  Order on WhatsApp
                </a>
                <Link href="/products" className="btn-ghost">
                  View Products <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {["pouch-blush-plain", "pouch-red-branded", "pouch-grey-printed"].map((n) => (
                      <span key={n} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-cream">
                        <Image src={`/images/${n}.jpg`} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="flex text-brand-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="font-semibold">10,000+ customers</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-ink/70">
                  <BadgeCheck className="h-5 w-5 text-brand-500" />
                  Cash on delivery, island-wide
                </div>
              </div>
            </Reveal>
          </div>

          {/* Collage */}
          <div className="relative lg:col-span-6">
            <Reveal delay={0.1} y={40}>
              <div className="relative mx-auto aspect-[1/1.02] max-w-xl">
                <div className="absolute inset-[6%] rounded-[3rem] bg-brand-500/90 rotate-[-4deg]" />
                <div className="absolute top-0 right-0 h-[78%] w-[78%] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-brand-900/30">
                  <Image
                    src="/images/pouch-navy-embossed-bulk.jpg"
                    alt="Rows of navy pouches with an embossed company logo"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 h-[52%] w-[46%] animate-float-slow overflow-hidden rounded-[2rem] border-[6px] border-cream shadow-2xl">
                  <Image
                    src="/images/pouch-red-branded.jpg"
                    alt="Red branded pouch held in hand"
                    fill
                    priority
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>

                {/* Floating: best seller */}
                <div className="absolute top-[8%] -left-2 flex animate-float items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-5 shadow-xl backdrop-blur sm:-left-8">
                  <span className="relative h-14 w-14 overflow-hidden rounded-xl bg-sand">
                    <Image src="/images/pouch-blush-plain.jpg" alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-brand-600 uppercase">Best seller</span>
                    <span className="block font-display text-base leading-tight">Makeup Pouch</span>
                  </span>
                </div>

                {/* Floating: orders */}
                <div className="absolute right-2 bottom-[6%] animate-float rounded-2xl bg-ink px-5 py-4 text-white shadow-2xl [animation-delay:1.5s] sm:-right-4">
                  <p className="font-display text-3xl leading-none">11,000+</p>
                  <p className="mt-1 text-xs text-white/60">orders delivered</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ───────── Stats ───────── */}
      <section className="container-x py-20 sm:py-24">
        <div className="grid gap-4 sm:grid-cols-3">
          {site.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card relative overflow-hidden px-8 py-10">
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand-100" />
                <p className="relative font-display text-6xl font-light tracking-tight text-ink sm:text-7xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="relative mt-2 text-sm font-semibold tracking-[0.14em] text-brand-700 uppercase">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Why Giftery ───────── */}
      <section className="container-x pb-24">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Why Giftery</span>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] font-light sm:text-6xl">
                Gifts people <em className="text-brand-600">keep</em>, brands people remember.
              </h2>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group card h-full p-7 transition duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-white">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted transition group-hover:text-white/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Popular products ───────── */}
      <section className="relative bg-sand py-24">
        <div className="container-x">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="eyebrow">Popular products</span>
                <h2 className="mt-5 font-display text-4xl leading-[1.05] font-light sm:text-6xl">
                  Loved by <em className="text-brand-600">thousands.</em>
                </h2>
              </div>
              <Link href="/products" className="btn-dark self-start md:self-auto">
                View all products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} cta="Ask on WhatsApp" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Your logo, your way ───────── */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <BeforeAfter
              before="/images/pouch-blush-plain.jpg"
              after="/images/pouch-blush-branded.jpg"
              beforeAlt="Plain blush pink pouch"
              afterAlt="The same pouch printed with a brand logo"
            />
            <p className="mt-4 text-center text-sm text-muted">Drag to see a plain pouch become a branded gift.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Your logo, your way</span>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-light sm:text-6xl">
              From plain pouch to <em className="text-brand-600">brand statement.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Custom printing and branding on pouches, bags and gift items. Every order is handled by our own team, from
              design and branding through to packing and delivery.
            </p>
            <ol className="mt-10 space-y-4">
              {[
                { icon: Palette, t: "Design and branding", d: "Send your logo. We place it, print it or emboss it." },
                { icon: PackageCheck, t: "Packing", d: "Each gift is checked and packed by our team." },
                { icon: Truck, t: "Delivery", d: "Delivered anywhere in Sri Lanka, with cash on delivery." },
              ].map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="flex items-start gap-5 rounded-2xl border border-ink/5 bg-white/70 p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg text-white">
                    0{i + 1}
                  </span>
                  <span>
                    <span className="flex items-center gap-2 font-semibold">
                      <Icon className="h-4 w-4 text-brand-600" /> {t}
                    </span>
                    <span className="mt-1 block text-[15px] text-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ───────── Corporate orders ───────── */}
      <section className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink">
            <Image
              src="/images/pouch-navy-embossed-bulk.jpg"
              alt="A large corporate order of embossed navy pouches"
              fill
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/20" />
            <div className="grain absolute inset-0 opacity-[0.06]" />
            <div className="relative grid gap-10 px-7 py-16 sm:px-14 sm:py-24 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase backdrop-blur">
                  Corporate orders
                </span>
                <h2 className="mt-6 font-display text-4xl leading-[1.02] font-light text-white sm:text-6xl">
                  Gifts for your team <em className="text-brand-400">and clients</em>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                  Planning year-end gifts, event giveaways or staff welcome packs? Tell us your quantity, budget and logo,
                  and we&apos;ll send you a quotation.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Request a quote <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Corporate gift quotation")}`}
                    className="btn border border-white/20 text-white hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" /> Email us
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap content-end gap-2 lg:col-span-5 lg:justify-end">
                {["Year-end gifts", "Event giveaways", "Staff welcome packs", "Client gifts", "Schools", "Promotions"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 backdrop-blur">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── Gallery ───────── */}
      <section className="container-x py-24 sm:py-32">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="eyebrow">From our workshop</span>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-light sm:text-6xl">
              Real orders, <em className="text-brand-600">real brands.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">Tap any photo to see it up close.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Gallery items={gallery} />
        </Reveal>
      </section>

      {/* ───────── Contact strip ───────── */}
      <section className="container-x">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-light sm:text-4xl">Get in touch</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:gap-3 transition-all">
              All contact details <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ContactStrip />
        </Reveal>
      </section>
    </>
  );
}
