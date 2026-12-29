import React from "react";
import { Award, Feather, Flag } from "lucide-react";
import { TRUST_BADGES } from "@/data/coolbat";

const BADGE_ICONS = {
  warranty: Award,
  lightweight: Feather,
  india: Flag,
};

export default function TrustStrip() {
  return (
    <section className="bg-brand-blue py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {TRUST_BADGES.map((badge) => {
            const Icon = BADGE_ICONS[badge.id as keyof typeof BADGE_ICONS];
            return (
              <div key={badge.id} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-blueLight">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-bold">{badge.label}</p>
                  <p className="text-sm text-white/80">{badge.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
