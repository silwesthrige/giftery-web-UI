"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

/**
 * The site is a static export, so there is no server to send mail.
 * The form builds the message and hands it to WhatsApp or the visitor's email app.
 */
export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [error, setError] = useState("");

  const body = () =>
    `Hi Giftery,\n\n${form.message}\n\nName: ${form.name}\nPhone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ""}`;

  const valid = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Please add your name, phone number and a message.");
      return false;
    }
    setError("");
    return true;
  };

  const sendWhatsApp = () => {
    if (valid()) window.open(whatsappLink(body()), "_blank", "noopener,noreferrer");
  };
  const sendEmail = () => {
    if (!valid()) return;
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(body())}`;
  };

  const field =
    "w-full rounded-2xl border border-ink/10 bg-cream/60 px-4 py-3.5 text-[15px] outline-none transition placeholder:text-ink/35 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100";

  return (
    <form
      className="card p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        sendWhatsApp();
      }}
      noValidate
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white">
          <Send className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-2xl">Send us a message</h2>
          <p className="text-sm text-muted">We usually reply within a few hours.</p>
        </div>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Name *</span>
          <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone *</span>
          <input className={field} type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="07X XXX XXXX" autoComplete="tel" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input className={field} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.lk" autoComplete="email" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">Message *</span>
          <textarea
            className={`${field} min-h-36 resize-y`}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us the product, quantity, budget and delivery date."
          />
        </label>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-whatsapp flex-1">
          <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="btn-dark flex-1">
          <Mail className="h-4 w-4" /> Send by email
        </button>
      </div>
    </form>
  );
}
