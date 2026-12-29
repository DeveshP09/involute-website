import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/coolbat";
import { PRODUCT_PAGES } from "@/data/products";

const products = Object.values(PRODUCT_PAGES);

export const metadata: Metadata = {
  title: `Products | ${BRAND.name}`,
  description:
    "Explore COOLBAT power electronics: Smart BMS modules, intelligent LiFePO4 chargers, energy telemetry monitors, and power distribution hubs.",
};

export default function AllProductsPage() {
  return (
    <main className="min-h-screen bg-white text-brand-blueDark">
      <section className="relative overflow-hidden border-b border-brand-blue/10 bg-brand-surface/70">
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
            <span className="font-semibold text-brand-blueDark">Products</span>
          </nav>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
            COOLBAT · Power Electronics Ecosystem
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-blueDark sm:text-5xl">
            Complete <span className="text-brand-blue">Energy & Control</span> Hardware
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-blueDark/80 sm:text-lg">
            Supporting BMS, charging, telemetry, and DC distribution systems engineered to work seamlessly with COOLBAT LiFePO4 battery packs.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-sm transition hover:border-brand-blue/40 hover:shadow-lg sm:p-8"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    {product.specCardTitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-brand-blueDark group-hover:text-brand-blue">
                    {product.breadcrumb}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-blueDark/75">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-blue">
                  View specifications
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}