import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/coolbat";
import { BATTERY_PACK_PAGES } from "@/data/batteryPacks";

const packs = Object.values(BATTERY_PACK_PAGES);

export const metadata: Metadata = {
  title: `Battery Packs | ${BRAND.name}`,
  description:
    "Explore COOLBAT LiFePO4 battery packs engineered for home inverters, solar storage, camping, and adventure trips.",
};

export default function BatteryPacksOverviewPage() {
  return (
    <main className="relative overflow-hidden bg-brand-surface/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-brand-blueDark/65"
        >
          <Link href="/#home" className="hover:text-brand-blue">
            Home
          </Link>
          <span>/</span>
          <span className="text-brand-blueDark">Battery Packs</span>
        </nav>

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
          COOLBAT · APPLICATION SERIES
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-blueDark sm:text-5xl">
          Engineered <span className="text-brand-blue">LiFePO4</span> Battery Packs
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-blueDark/80 sm:text-lg">
          Choose an application series to view typical voltage, capacity, BMS, and operating envelopes.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {packs.map((pack) => (
            <Link
              key={pack.slug}
              href={`/battery-packs/${pack.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-sm transition hover:border-brand-blue/40 hover:shadow-lg sm:p-8"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                  {pack.envelopeTitle}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-brand-blueDark group-hover:text-brand-blue">
                  {pack.breadcrumb}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-blueDark/75">
                  {pack.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-blue">
                View specs
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}