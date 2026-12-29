import React from "react";
import { Compass, Home, Sun, Tent } from "lucide-react";
import { APPLICATIONS } from "@/data/coolbat";

const APP_ICONS = {
  "home-inverter": Home,
  solar: Sun,
  camping: Tent,
  "adventure-trip": Compass,
};

export default function CompatibleApplications() {
  return (
    <section
      id="applications"
      className="border-t border-brand-blue/10 bg-brand-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
            Compatible Applications
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark sm:text-4xl">
            Power That Fits Everywhere You Go
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APPLICATIONS.map((app) => {
            const Icon = APP_ICONS[app.id as keyof typeof APP_ICONS];
            return (
              <article
                key={app.id}
                className="flex flex-col items-start rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blueLight text-brand-blue">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-blueDark">
                  {app.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                  {app.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
