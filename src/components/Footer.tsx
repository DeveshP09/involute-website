import React from "react";
import { BRAND } from "@/data/coolbat";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-blue/10 bg-brand-blueDark py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-sm sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-bold">
            {BRAND.name} — {BRAND.tagline}
          </p>
          <p className="mt-0.5 text-xs text-white/70">
            &copy; {year} {BRAND.name}. {BRAND.origin}.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/80">
          <a href={BRAND.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blueLight">
            {BRAND.website}
          </a>
          <a href={`mailto:${BRAND.email}`} className="hover:text-brand-blueLight">
            {BRAND.email}
          </a>
          <a href={BRAND.phoneHref} className="hover:text-brand-blueLight">
            {BRAND.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
