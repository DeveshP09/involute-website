"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import {
  CAREER_PILLARS,
  HIRING_PROCESS,
  OPEN_ROLES,
  type CareerDepartment,
  type JobRole,
} from "@/data/careers";
import { BRAND } from "@/data/coolbat";

const DEPARTMENTS: readonly CareerDepartment[] = [
  "All",
  "Battery & BMS Engineering",
  "Testing & Quality",
  "Manufacturing & Supply Chain",
  "Growth & Customer Support",
];

export default function CareersBoard() {
  const [selectedDept, setSelectedDept] = useState<CareerDepartment>("All");
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);

  const filteredRoles = useMemo(() => {
    if (selectedDept === "All") return OPEN_ROLES;
    return OPEN_ROLES.filter((role) => role.department === selectedDept);
  }, [selectedDept]);

  const mailtoHref = (roleTitle?: string) => {
    const subject = encodeURIComponent(
      roleTitle
        ? `Application: ${roleTitle} — ${BRAND.name}`
        : `General Application — ${BRAND.name}`,
    );
    const body = encodeURIComponent(
      `Hi ${BRAND.name} Team,\n\nI would like to apply for ${
        roleTitle ?? "an open role"
      }.\n\nLinkedIn / Portfolio:\nSummary:\n`,
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="min-h-screen bg-white text-brand-blueDark">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-brand-blue/10 bg-brand-surface/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-brand-blueDark/65"
          >
            <Link href="/#home" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span>/</span>

            {selectedDept === "All" ? (
              <span className="font-semibold text-brand-blueDark">Careers</span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedDept("All")}
                  className="transition-colors hover:text-brand-blue"
                >
                  Careers
                </button>
                <span>/</span>
                <span className="font-semibold text-brand-blueDark">
                  {selectedDept}
                </span>
              </>
            )}
          </nav>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
            Careers at {BRAND.name}
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-brand-blueDark sm:text-5xl">
            Build safer, longer-lasting{" "}
            <span className="text-brand-blue">LiFePO4</span> energy systems
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-blueDark/80 sm:text-lg">
            Join the engineers, testers, and operators behind {BRAND.product}. We value clear
            documentation, disciplined hardware testing, and practical problem-solving.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#open-roles"
              className="rounded-xl bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blueDark"
            >
              Explore Open Roles
            </a>
            <a
              href={mailtoHref()}
              className="rounded-xl border border-brand-blue/20 bg-white px-5 py-3 text-sm font-semibold text-brand-blueDark transition hover:border-brand-blue/40 hover:bg-brand-surface"
            >
              Send General Profile
            </a>
          </div>

          {/* Pillars */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CAREER_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-bold text-brand-blueDark">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles + Department Filter */}
      <section id="open-roles" className="border-b border-brand-blue/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                Teams & Openings
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark">
                Open Roles
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by team">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-brand-blueDark text-white"
                        : "border border-brand-blue/15 bg-brand-surface/60 text-brand-blueDark/80 hover:border-brand-blue/35 hover:text-brand-blue"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4">
            {filteredRoles.map((role) => (
              <article
                key={role.id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-sm transition hover:border-brand-blue/35 md:flex-row md:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="rounded-full bg-brand-blue/10 px-3 py-1 font-semibold text-brand-blue">
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-brand-blueDark/65">
                      <MapPin className="h-3.5 w-3.5" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-brand-blueDark/65">
                      <Briefcase className="h-3.5 w-3.5" />
                      {role.type} · {role.experience}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-brand-blueDark">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-blueDark/75">
                    {role.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className="rounded-xl border border-brand-blue/20 px-4 py-2.5 text-sm font-semibold text-brand-blueDark transition hover:bg-brand-surface"
                  >
                    Details
                  </button>
                  <a
                    href={mailtoHref(role.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blueDark"
                  >
                    Apply
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="bg-brand-surface/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
            How We Hire
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-blueDark">
            Simple, Signal-First Process
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-brand-blue/15 bg-white p-6"
              >
                <span className="font-mono text-sm font-bold text-brand-blue">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-brand-blueDark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-blueDark/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Details Modal */}
      {selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-blueDark/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-xl sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
              {selectedRole.department}
            </p>
            <h3
              id="role-modal-title"
              className="mt-2 text-2xl font-bold text-brand-blueDark"
            >
              {selectedRole.title}
            </h3>
            <p className="mt-2 text-xs font-medium text-brand-blueDark/65">
              {selectedRole.location} · {selectedRole.type} · {selectedRole.experience}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brand-blueDark/80">
              {selectedRole.summary}
            </p>
            <p className="mt-4 rounded-xl bg-brand-surface p-3.5 text-xs text-brand-blueDark/75">
              Send your resume and any relevant CAD, firmware, or test-bench samples to{" "}
              <span className="font-semibold text-brand-blueDark">{BRAND.email}</span>.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="rounded-xl border border-brand-blue/20 px-4 py-2.5 text-sm font-semibold text-brand-blueDark hover:bg-brand-surface"
              >
                Close
              </button>
              <a
                href={mailtoHref(selectedRole.title)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blueDark"
              >
                Apply via Email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}