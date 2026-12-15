import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site } from "@/config/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

const fbVerification = process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION;
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Giftery | Corporate Gifts in Sri Lanka",
    template: "%s | Giftery",
  },
  description:
    "Giftery is Sri Lanka's premier corporate gifting partner. Custom corporate gifts, branded pouches and gift packs, delivered island-wide with cash on delivery.",
  applicationName: site.name,
  keywords: ["corporate gifts Sri Lanka", "branded pouches", "makeup pouch", "custom gifts", "Giftery", "promotional gifts Colombo"],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_LK",
    url: site.url,
    title: "Giftery | Corporate Gifts in Sri Lanka",
    description: "Branding made memorable. Custom corporate gifts, branded pouches and gift packs, delivered across Sri Lanka.",
  },
  twitter: { card: "summary_large_image" },
  // Meta domain verification: set NEXT_PUBLIC_FB_DOMAIN_VERIFICATION before building.
  other: fbVerification ? { "facebook-domain-verification": fbVerification } : {},
};

export const viewport: Viewport = {
  themeColor: "#F7931E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />

        {pixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
