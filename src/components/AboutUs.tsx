"use client";

import React from "react";
import { ShieldCheck, Zap, Flag } from "lucide-react";
import { BRAND } from "@/data/coolbat";

const HIGHLIGHTS = [
  {
    id: "tech",
    title: "Advanced LiFePO₄",
    detail: "Safe, lightweight lithium battery engineering built for 5000+ cycles.",
    Icon: Zap,
  },
  {
    id: "warranty",
    title: "5 Year Warranty",
    detail: "Reliable long-term coverage with 10+ years of active battery life.",
    Icon: ShieldCheck,
  },
  {
    id: "india",
    title: "Made in India",
    detail: "Designed and engineered specifically for Indian power conditions.",
    Icon: Flag,
  },
] as const;

export default function AboutUs() {
  return (
    <section
      id="about"
      className="border-t border-brand-blue/10 bg-brand-surface/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              About Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark sm:text-4xl">
              {BRAND.tagline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-blueDark/80">
              At <span className="font-semibold text-brand-blueDark">{BRAND.name}</span>,
              we build the <span className="font-semibold text-brand-blue">{BRAND.product}</span>{" "}
              using {BRAND.technology}. Our mission is to replace heavy, short-lived,
              high-maintenance batteries with clean, smart, and dependable energy storage.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-blueDark/75">
              Whether you need uninterrupted backup for your home inverter, clean storage
              for solar setups, or lightweight portable power for camping and adventure trips,
              our maintenance-free batteries with smart app control are engineered to keep you
              powered everywhere.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-1">
              {HIGHLIGHTS.map(({ id, title, detail, Icon }) => (
                <div
                  key={id}
                  className="flex items-start gap-4 rounded-2xl border border-brand-blue/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-brand-blueDark">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-blueDark/75">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}