import React from "react";
import { ArrowRight, BatteryCharging, ShieldCheck, Smartphone } from "lucide-react";
import { BRAND } from "@/data/coolbat";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-brand-blueLight via-white to-brand-greenSoft/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/25/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              <BatteryCharging className="h-4 w-4" aria-hidden="true" />
              {BRAND.technology}
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-brand-blueDark sm:text-5xl lg:text-6xl">
              {BRAND.product}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-blueDark/80 sm:text-lg">
              Reliable, lightweight lithium energy storage built for{" "}
              <strong className="text-brand-blue">5000+ life cycles</strong>,{" "}
              <strong className="text-brand-blue">10+ years of active life</strong>,
              smart app control, and life-long maintenance-free operation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#applications"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-blueDark"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-brand- bg-white px-7 py-3.5 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-blueSoft"
              >
                Talk to Our Team
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
  <div className="relative mx-auto max-w-md rounded-3xl border border-brand-blue/15 bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
    
    {/* Header */}
    <div className="flex items-center justify-between border-b border-brand-blue/10 pb-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">Involute</p>
        <p className="text-lg font-bold text-brand-blueDark">COOLBAT LiFePO₄</p>
      </div>
      <span className="rounded-full bg-brand-blueSoft px-3 py-1 text-xs font-bold text-brand-blue">
        5 Yr Warranty
      </span>
    </div>

    {/* Animated Battery Hero Box */}
    <div className="relative my-8 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-blue to-brand-blueDark p-8 text-white">
      
      {/* Background Ambient Radial Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/20 blur-2xl animate-pulse"></div>

      {/* Energy Rings & Waves Container */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        
        {/* Horizontal Electric Pulse Waves (Left & Right) */}
        <svg className="pointer-events-none absolute -left-16 h-16 w-64 opacity-80" viewBox="0 0 260 60" fill="none">
          <path className="energy-wave" d="M0 30 Q 25 18, 45 30 T 90 30 M170 30 Q 195 18, 215 30 T 260 30" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
          <path className="energy-wave-delayed" d="M10 30 Q 30 42, 50 30 T 90 30 M170 30 Q 190 42, 210 30 T 250 30" stroke="#6ee7b7" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>

        {/* Outer Dashed Orbit Ring (Slow Spin) */}
        <div className="absolute inset-0 rounded-full border border-dashed border-emerald-400/40 animate-spin-slow"></div>

        {/* Middle Glowing Energy Arcs (Reverse Spin) */}
        <svg className="absolute inset-1.5 h-[116px] w-[116px] animate-spin-reverse" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="54" stroke="#34d399" strokeWidth="2.5" strokeDasharray="55 130" strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        </svg>

        {/* Expanding Pulse Ripple */}
        <div className="absolute h-20 w-20 rounded-full border border-emerald-400/60 animate-ping-slow"></div>

        {/* Floating Energy Sparks */}
        <span className="spark spark-1 absolute -top-1 right-4 text-xs font-bold text-emerald-300">+</span>
        <span className="spark spark-2 absolute bottom-2 left-3 text-[10px] font-bold text-emerald-300">+</span>
        <span className="spark spark-3 absolute top-3 left-2 h-1.5 w-1.5 rounded-full bg-emerald-300"></span>

        {/* Core Battery Circle */}
        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-blue/25Light bg-white/10 backdrop-blur-sm shadow-[0_0_25px_rgba(52,211,153,0.45)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-battery-charging h-10 w-10 text-brand-blueLight animate-bolt-pulse">
            <path d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"></path>
            <path d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"></path>
            <path d="m11 7-3 5h4l-3 5"></path>
            <line x1="22" x2="22" y1="11" y2="13"></line>
          </svg>
        </div>
      </div>

      {/* Counter Text */}
      <p className="relative z-10 mt-3 text-3xl font-extrabold tracking-tight">5000+</p>
      <p className="relative z-10 text-xs font-medium uppercase tracking-widest text-white/80">Life Cycles</p>
    </div>

    {/* Bottom Feature Cards */}
    <div className="grid grid-cols-2 gap-3 text-center">
      <div className="group rounded-xl bg-brand-surface p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smartphone mx-auto h-5 w-5 text-brand-blue transition-transform duration-300 group-hover:scale-110">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
          <path d="M12 18h.01"></path>
        </svg>
        <p className="mt-1.5 text-xs font-semibold text-brand-blueDark">App Control</p>
      </div>

      <div className="group rounded-xl bg-brand-surface p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check mx-auto h-5 w-5 text-brand-blue transition-transform duration-300 group-hover:scale-110">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
          <path d="m9 12 2 2 4-4"></path>
        </svg>
        <p className="mt-1.5 text-xs font-semibold text-brand-blueDark">Maintenance-Free</p>
      </div>
    </div>

  </div>
</div>
        </div>
      </div>
    </section>
  );
}
