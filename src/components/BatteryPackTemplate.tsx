import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";

export interface BatteryPackSpec {
  label: string;
  value: string;
}

export interface BatteryPackHighlight {
  eyebrow: string;
  title: string;
  description: string;
}

export interface BatteryPackFeature {
  title: string;
  description: string;
}

export interface BatteryPackStep {
  number: string;
  title: string;
  description: string;
}

export interface BatteryPackRelatedLink {
  label: string;
  href: string;
}

export interface BatteryPackPageData {
  slug: string;
  breadcrumb: string;
  eyebrow: string;
  titleWhite: string;
  titleGreen: string;
  description: string;
  ctaPrimary: string;
  envelopeTitle: string;
  specs: readonly BatteryPackSpec[];
  envelopeNote: string;
  highlights: readonly BatteryPackHighlight[];
  featuresEyebrow: string;
  featuresTitle: string;
  featuresSubtitle: string;
  features: readonly BatteryPackFeature[];
  steps: readonly BatteryPackStep[];
  ctaHeading: string;
  ctaSubtext: string;
  relatedLinks: readonly BatteryPackRelatedLink[];
}

export default function BatteryPackTemplate({
  data,
}: {
  data: BatteryPackPageData;
}) {
  return (
    <main className="min-h-screen bg-white text-brand-blueDark">
      {/* Hero + Technical Envelope Split */}
      <section className="relative overflow-hidden border-b border-brand-blue/10 bg-brand-surface/70">
        {/* Subtle Light Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-brand-blueDark/65"
          >
            <Link href="/#home" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/battery-packs"
              className="transition-colors hover:text-brand-blue"
            >
              Battery Packs
            </Link>
            <span>/</span>
            <span className="font-semibold text-brand-blueDark">
              {data.breadcrumb}
            </span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title, Summary & Actions */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                {data.eyebrow}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-blueDark sm:text-5xl lg:leading-[1.12]">
                {data.titleWhite}{" "}
                <span className="block text-brand-blue">{data.titleGreen}</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-brand-blueDark/80 sm:text-lg">
                {data.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blueDark"
                >
                  {data.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/battery-packs"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-blue/20 bg-white px-5 py-3.5 text-sm font-semibold text-brand-blueDark transition hover:border-brand-blue/40 hover:bg-brand-surface"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All Battery Packs
                </Link>
              </div>
            </div>

            {/* Right Column: Light Envelope Spec Card */}
            <aside className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-lg shadow-brand-blueDark/5 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                    {data.envelopeTitle}
                  </h2>
                  <span className="rounded-full bg-brand-blue/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-blue">
                    COOLBAT
                  </span>
                </div>

                <dl className="mt-6 divide-y divide-brand-blue/10 text-sm">
                  {data.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <dt className="shrink-0 text-brand-blueDark/65">
                        {spec.label}
                      </dt>
                      <dd className="break-words text-right font-mono text-xs font-medium text-brand-blueDark sm:text-sm">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 border-t border-brand-blue/10 pt-4 font-mono text-xs leading-relaxed text-brand-blueDark/60">
                  {data.envelopeNote}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Key Highlights Section */}
      {data.highlights.length > 0 && (
        <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {data.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-blue/15 bg-brand-surface/50 p-6 sm:p-8"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    {item.eyebrow}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-brand-blueDark sm:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-blueDark/80 sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Grid */}
      {data.features.length > 0 && (
        <section className="border-b border-brand-blue/10 bg-brand-surface/40 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                {data.featuresEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-blueDark sm:text-4xl">
                {data.featuresTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-blueDark/75">
                {data.featuresSubtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-brand-blue/12 bg-white p-6 shadow-sm transition hover:border-brand-blue/30 hover:shadow-md"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-blueDark">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deployment / Process Steps */}
      {data.steps.length > 0 && (
        <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
              <Layers className="h-4 w-4" />
              How It Works
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-blueDark">
              From Requirement to Deployment
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-brand-blue/15 bg-brand-surface/45 p-6"
                >
                  <span className="font-mono text-sm font-bold text-brand-blue">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-brand-blueDark">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA + Related Series Links */}
      <section className="bg-brand-surface/70 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-blue/15 bg-white p-8 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-brand-blueDark sm:text-3xl">
                {data.ctaHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75 sm:text-base">
                {data.ctaSubtext}
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blueDark"
            >
              {data.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {data.relatedLinks.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-brand-blueDark/60">
                Explore more:
              </span>
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-brand-blue/15 bg-white px-4 py-1.5 text-xs font-semibold text-brand-blueDark/80 transition hover:border-brand-blue/40 hover:text-brand-blue"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}