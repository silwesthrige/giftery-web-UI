/**
 * Single source of truth for every business detail on the site.
 * Meta compares these with your verification documents, so keep them
 * exactly as they appear on the business registration certificate.
 */
export const site = {
  name: "Giftery",
  registeredName: "Giftery",
  registrationNumber: "U/BADU/2374",
  tagline: "Branding made memorable.",
  description: "Sri Lanka's premier corporate gifting partner",
  category: "Gift shop / corporate gifts",
  url: "https://giftery.lk",

  address: {
    street: "NO 39, Polkotuwa",
    locality: "Hambawela",
    region: "Badulla",
    country: "Sri Lanka",
    countryCode: "LK",
  },

  phoneLocal: "076 553 7184",
  phoneIntl: "+94 76 553 7184",
  phoneHref: "tel:+94765537184",
  whatsappNumber: "94765537184",
  email: "support@giftery.lk",
  facebook: "https://www.facebook.com/Giftery9.lk",
  facebookLabel: "facebook.com/Giftery9.lk",

  hours: "Online orders accepted 24/7.",
  payment: "Cash on delivery, island-wide",

  stats: [
    { value: 10000, suffix: "+", label: "Happy customers" },
    { value: 11000, suffix: "+", label: "Orders delivered" },
    { value: 180, suffix: "+", label: "Products" },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region}, ${site.address.country}`;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productWhatsappLink(productName: string) {
  return whatsappLink(`Hi Giftery, I'm interested in the ${productName}`);
}

export const quoteMessage =
  "Hi Giftery, I'd like a quotation for corporate gifts.\nQuantity:\nBudget:\nDelivery date:\n(I'll share our logo here.)";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/delivery-returns", label: "Delivery & Returns" },
] as const;
