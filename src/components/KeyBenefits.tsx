import React from "react";
import { RefreshCw, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { KEY_BENEFITS } from "@/data/coolbat";

const ICONS = {
  lifecycle: RefreshCw,
  "active-life": ShieldCheck,
  "app-control": Smartphone,
  "maintenance-free": Wrench,
};

export default function KeyBenefits() {
  return (
    <section id="benefits" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
            Key Benefits
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark sm:text-4xl">
            Engineered for Long-Term, Worry-Free Power
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_BENEFITS.map((item) => {
            const Icon = ICONS[item.id as keyof typeof ICONS];
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-brand-blue/10 bg-brand-surface/70 p-6 transition-shadow hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueSoft text-brand-blue">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-2xl font-extrabold text-brand-blue">
                  {item.metric}
                </p>
                <h3 className="mt-1 text-base font-bold text-brand-blueDark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                  {item.subtitle}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
