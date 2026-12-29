"use client";

import React, { useState } from "react";
import { BRAND } from "@/data/coolbat";
import { BATTERY_PACK_LINKS } from "@/data/batteryPacks";
import { PRODUCT_NAV_LINKS } from "@/data/products";
import { AlertCircle, CheckCircle2, Mail, Phone, Send, Share2 } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [batteryPack, setBatteryPack] = useState("");
  const [product, setProduct] = useState("");
  const [selectionError, setSelectionError] = useState("");

  const hasValidSelection = (pack: string, prod: string) => {
    const validPack = pack !== "" && pack !== "None / Not Sure";
    const validProd = prod !== "" && prod !== "None / Not Sure";
    return validPack || validProd;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!hasValidSelection(batteryPack, product)) {
      setSelectionError("Please select at least a Battery Pack or a Product.");
      return;
    }

    setSelectionError("");
    setSubmitted(true);
  };

  const handleBatteryPackChange = (value: string) => {
    setBatteryPack(value);
    if (hasValidSelection(value, product)) {
      setSelectionError("");
    }
  };

  const handleProductChange = (value: string) => {
    setProduct(value);
    if (hasValidSelection(batteryPack, value)) {
      setSelectionError("");
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setBatteryPack("");
    setProduct("");
    setSelectionError("");
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: BRAND.linkedinUrl?.trim() || "",
      hoverClass: "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: BRAND.instagramUrl?.trim() || "",
      hoverClass: "hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: BRAND.whatsappUrl?.trim() || "",
      hoverClass: "hover:border-[#25D366] hover:bg-[#25D366] hover:text-white",
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.57 4.07 3.6.57.24 1.01.39 1.36.5.57.18 1.09.15 1.5.09.46-.07 1.41-.58 1.61-1.13.2-.56.2-1.03.14-1.13-.06-.1-.22-.16-.46-.28-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.64-1.2-1.42-1.34-1.66-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.41-.14 0-.3-.01-.46-.01z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              Get in Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark sm:text-4xl">
              Connect With {BRAND.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-blueDark/75 sm:text-base">
              Have questions about COOLBAT Lithium Battery or compatible
              applications? Reach out directly using the details below or send a
              quick message.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 rounded-xl border border-brand-blue/10 bg-brand-surface p-4 text-sm font-medium text-brand-blueDark hover:border-brand-blue/30"
              >
                <Mail className="h-5 w-5 text-brand-blue" />
                {BRAND.email}
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-brand-blue/10 bg-brand-surface p-4 text-sm font-medium text-brand-blueDark hover:border-brand-blue/30"
              >
                <Phone className="h-5 w-5 text-brand-blue" />
                {BRAND.phone}
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-brand-blue/10 bg-brand-surface p-4">
              <div className="flex items-center gap-3">
                <Share2 className="h-5 w-5 text-brand-blue" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blueDark/80">
                  Our Socials
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ name, href, icon, hoverClass }) =>
                  href ? (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-brand-blue/10 bg-white text-brand-blueDark shadow-xs transition-all duration-200 hover:-translate-y-0.5 ${hoverClass}`}
                    >
                      {icon}
                    </a>
                  ) : (
                    <span
                      key={name}
                      aria-disabled="true"
                      title={`${name} link not configured`}
                      className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg border border-brand-blue/10 bg-white/60 text-brand-blueDark/40"
                    >
                      {icon}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-brand-blue/15 bg-brand-surface p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-start gap-3 py-8">
                  <CheckCircle2 className="h-10 w-10 text-brand-blue" />
                  <h3 className="text-xl font-bold text-brand-blueDark">
                    Thank you for your inquiry!
                  </h3>
                  <p className="text-sm text-brand-blueDark/75">
                    Your message has been captured locally in this template.
                    Connect this form to your email or CRM endpoint for live
                    submissions.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 rounded-full border border-brand-blue px-5 py-2 text-sm font-semibold text-brand-blue hover:bg-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row 1: First Name & Last Name */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-brand-blueDark"
                      >
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        required
                        type="text"
                        placeholder="First name"
                        className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-brand-blueDark"
                      >
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        required
                        type="text"
                        placeholder="Last name"
                        className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Email */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-brand-blueDark"
                      >
                        Phone *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        required
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-brand-blueDark"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        required
                        type="email"
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:border-brand-blue focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 3: Battery Pack & Product (at least one required) */}
                  <div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="batteryPack"
                          className="block text-sm font-medium text-brand-blueDark"
                        >
                          Battery Pack
                        </label>
                        <select
                          id="batteryPack"
                          name="batteryPack"
                          value={batteryPack}
                          onChange={(e) => handleBatteryPackChange(e.target.value)}
                          aria-invalid={Boolean(selectionError)}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:outline-none ${
                            selectionError
                              ? "border-red-500 focus:border-red-500"
                              : "border-brand-blue/20 focus:border-brand-blue"
                          }`}
                        >
                          <option value="">Select a battery pack</option>
                          {BATTERY_PACK_LINKS.map((pack) => (
                            <option key={pack.href} value={pack.label}>
                              {pack.label}
                            </option>
                          ))}
                          <option value="None / Not Sure">None / Not Sure</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="product"
                          className="block text-sm font-medium text-brand-blueDark"
                        >
                          Product
                        </label>
                        <select
                          id="product"
                          name="product"
                          value={product}
                          onChange={(e) => handleProductChange(e.target.value)}
                          aria-invalid={Boolean(selectionError)}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:outline-none ${
                            selectionError
                              ? "border-red-500 focus:border-red-500"
                              : "border-brand-blue/20 focus:border-brand-blue"
                          }`}
                        >
                          <option value="">Select a product</option>
                          {PRODUCT_NAV_LINKS.filter(
                            (item) => item.href !== "/products"
                          ).map((item) => (
                            <option key={item.href} value={item.label}>
                              {item.label}
                            </option>
                          ))}
                          <option value="None / Not Sure">None / Not Sure</option>
                        </select>
                      </div>
                    </div>

                    {selectionError ? (
                      <p
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {selectionError}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-xs text-brand-blueDark/60">
                        * Please select at least a Battery Pack or a Product.
                      </p>
                    )}
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-brand-blueDark"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="How can we help you?"
                      className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-white px-4 py-2.5 text-sm text-brand-blueDark focus:border-brand-blue focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blueDark"
                  >
                    Send Inquiry
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}