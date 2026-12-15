import type { Metadata } from "next";
import { ArrowUpRight, CalendarHeart, MessageCircle } from "lucide-react";
import products from "@/data/products.json";
import { PageHero } from "@/components/PageHero";
import { ProductCard, type Product } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { quoteMessage, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Giftery's most popular corporate gifts: makeup pouches, branded corporate pouches and custom printed gift items. Order on WhatsApp with cash on delivery.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const list = products as Product[];
  return (
    <>
      <PageHero
        eyebrow={`${list.length} popular picks`}
        title={
          <>
            Our <em className="text-gradient font-normal">products</em>
          </>
        }
        intro="Browse some of our most popular gifts. Prices and customisation options vary by quantity - message us for a quote."
        image="/images/pouch-red-branded.jpg"
        imageAlt="Red pouch with a white logo print, held in hand"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Get a quote
          </a>
        </div>
      </PageHero>

      <section className="container-x pb-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}

          {/* Custom request tile */}
          <Reveal delay={0.16}>
            <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white">
              <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-500/40 blur-3xl" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <h3 className="mt-8 font-display text-3xl leading-tight">Looking for something else?</h3>
                <p className="mt-3 text-white/65">
                  We have 180+ products, including bags, gift packs and seasonal offers. Tell us what you need.
                </p>
              </div>
              <a
                href={whatsappLink("Hi Giftery, I'm looking for a gift that isn't on your website.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary relative mt-8 self-start"
              >
                Ask on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-12">
        <Reveal>
          <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <CalendarHeart className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-2xl sm:text-3xl">Seasonal gift offers</h2>
              <p className="mt-1 text-muted">Christmas, Avurudu, Valentine&apos;s and more. Ask us about this season&apos;s offers.</p>
            </div>
            <a
              href={whatsappLink("Hi Giftery, what seasonal gift offers do you have right now?")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark"
            >
              See current offers <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
