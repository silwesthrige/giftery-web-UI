import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { fullAddress, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Giftery collects, uses and protects your personal information, and how to request deletion of your data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="15 December 2026" current="/privacy-policy">
      <p>
        This Privacy Policy explains how Giftery (&quot;Giftery&quot;, &quot;we&quot;, &quot;us&quot;), operated by{" "}
        {site.registeredName}, {fullAddress}, collects, uses and protects your personal information when you visit
        giftery.lk, contact us, or place an order through our website, WhatsApp, Facebook, Instagram, phone or SMS.
      </p>

      <h2 id="information-we-collect">1. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us:</strong> your name, phone number, email address, delivery address, order
          details, and any messages you send us, including through WhatsApp, Facebook Messenger or Instagram.
        </li>
        <li>
          <strong>Order and payment information:</strong> products ordered, quantities, prices, delivery status and
          cash-on-delivery payment records. We do not collect or store card details on our website.
        </li>
        <li>
          <strong>Information collected automatically:</strong> when you visit our website, we may collect your IP
          address, browser type, device information, pages visited and referring links, through cookies and similar
          technologies.
        </li>
        <li>
          <strong>Information from Meta platforms:</strong> if you interact with our Facebook or Instagram pages or ads,
          or message us there, we receive information that Meta makes available to us, such as your public profile name
          and the messages you send.
        </li>
      </ul>

      <h2 id="how-we-use">2. How we use your information</h2>
      <ul>
        <li>To process, confirm, pack and deliver your orders</li>
        <li>To contact you about your order, including by phone, SMS or WhatsApp</li>
        <li>To respond to questions, quotation requests and complaints</li>
        <li>To send offers and updates, where you have agreed to receive them (you can opt out any time)</li>
        <li>
          To improve our website, products and advertising, including measuring the results of our ads on Facebook and
          Instagram
        </li>
        <li>To keep records required for accounting and legal purposes, and to prevent fraud</li>
      </ul>

      <h2 id="sharing">3. Sharing your information</h2>
      <p>We do not sell your personal information. We share it only with:</p>
      <ul>
        <li>
          <strong>Courier and delivery partners</strong>, so they can deliver your order and collect cash-on-delivery
          payments
        </li>
        <li>
          <strong>SMS and messaging providers</strong>, to send order confirmations and updates
        </li>
        <li>
          <strong>Service providers</strong> who host our website and systems or help us operate our business, under
          confidentiality obligations
        </li>
        <li>
          <strong>Meta Platforms</strong> (Facebook, Instagram, WhatsApp), when you communicate with us through their
          services or when we use their advertising and measurement tools
        </li>
        <li>
          <strong>Authorities</strong>, where required by law
        </li>
      </ul>

      <h2 id="cookies">4. Cookies and advertising tools</h2>
      <p>
        Our website may use cookies and tools such as the Meta Pixel and Google Analytics to understand how visitors use
        the site and to show relevant ads. You can block or delete cookies in your browser settings, and manage ad
        preferences in your Facebook and Google account settings.
      </p>

      <h2 id="retention">5. Data retention</h2>
      <p>
        We keep order and customer records for as long as needed to provide our services and meet legal, tax and
        accounting requirements. Messages and marketing data are kept until you ask us to delete them or they are no
        longer needed.
      </p>

      <h2 id="security">6. Data security</h2>
      <p>
        We use reasonable technical and organisational measures to protect your information, including access controls
        on our order management system. No method of transmission over the internet is completely secure, but we work to
        protect your data.
      </p>

      <h2 id="your-rights">7. Your rights</h2>
      <p>
        Subject to applicable law, including Sri Lanka&apos;s Personal Data Protection Act, No. 9 of 2022, you may ask us
        to:
      </p>
      <ul>
        <li>Access the personal information we hold about you</li>
        <li>Correct inaccurate information</li>
        <li>Delete your information, unless we must keep it by law</li>
        <li>Stop sending you marketing messages</li>
      </ul>

      <div id="data-deletion" className="my-10 rounded-3xl border border-brand-200 bg-brand-50/60 p-6 sm:p-8">
        <h2 className="mt-0!">8. Data deletion requests</h2>
        <p className="mb-0!">
          To delete your data, send an email to <a href={`mailto:${site.email}?subject=Data%20Deletion%20Request`}>{site.email}</a>{" "}
          or a WhatsApp message to{" "}
          <a href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Data Deletion Request")}`} target="_blank" rel="noopener noreferrer">
            {site.phoneIntl}
          </a>{" "}
          with the subject &quot;Data Deletion Request&quot;, your name and the phone number used for orders. We will
          confirm and process your request within 30 days, except for records we are legally required to keep.
        </p>
      </div>

      <h2 id="children">9. Children&apos;s privacy</h2>
      <p>
        Our services are not directed to children under 16, and we do not knowingly collect their personal information.
      </p>

      <h2 id="changes">10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The latest version will always be on this page with the &quot;Last
        updated&quot; date.
      </p>

      <h2 id="contact">11. Contact us</h2>
      <p>
        <strong>Giftery</strong> - {site.registeredName}
        <br />
        {fullAddress}
        <br />
        Phone / WhatsApp: <a href={site.phoneHref}>{site.phoneIntl}</a>
        <br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalLayout>
  );
}
