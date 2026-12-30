"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { BATTERY_PACK_LINKS, BRAND, NAV_LINKS } from "@/data/coolbat";
import { PRODUCT_NAV_LINKS } from "@/data/products";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Desktop dropdown states
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  // Mobile accordion states
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const beforeBatteryLinks = NAV_LINKS.slice(0, 2); // Home, About
  const afterProductsLinks = NAV_LINKS.slice(3); // Benefits, Contact, Careers

  const renderBatteryDropdownDesktop = () => (
    <div
      className="relative"
      onMouseEnter={() => {
        setDropdownOpen(true);
        setProductsOpen(false);
      }}
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <button
        type="button"
        onClick={() => {
          setDropdownOpen((prev) => !prev);
          setProductsOpen(false);
        }}
        aria-expanded={dropdownOpen}
        className="flex items-center gap-1 py-2 text-sm font-medium text-brand-blueDark/80 transition-colors hover:text-brand-blue"
      >
        Battery Packs
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {dropdownOpen && (
        <div className="absolute left-0 top-full z-50 w-72 rounded-2xl border border-brand-blue/10 bg-white p-2 shadow-xl">
          <ul className="flex flex-col">
            {BATTERY_PACK_LINKS.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link
                  href={item.href}
                  onClick={() => setDropdownOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-brand-blueDark/80 transition-colors hover:bg-brand-surface hover:text-brand-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderProductsDropdownDesktop = () => (
    <div
      className="relative"
      onMouseEnter={() => {
        setProductsOpen(true);
        setDropdownOpen(false);
      }}
      onMouseLeave={() => setProductsOpen(false)}
    >
      <button
        type="button"
        onClick={() => {
          setProductsOpen((prev) => !prev);
          setDropdownOpen(false);
        }}
        aria-expanded={productsOpen}
        className="flex items-center gap-1 py-2 text-sm font-medium text-brand-blueDark/80 transition-colors hover:text-brand-blue"
      >
        Products
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            productsOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {productsOpen && (
        <div className="absolute left-0 top-full z-50 w-72 rounded-2xl border border-brand-blue/10 bg-white p-2 shadow-xl">
          <ul className="flex flex-col">
            {PRODUCT_NAV_LINKS.map((item, idx) => (
              <React.Fragment key={`${item.href}-${item.label}`}>
                <li>
                  <Link
                    href={item.href}
                    onClick={() => setProductsOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm transition-colors hover:bg-brand-surface hover:text-brand-blue ${
                      idx === 0
                        ? "font-semibold text-brand-blueDark"
                        : "font-medium text-brand-blueDark/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
                {idx === 0 && (
                  <li aria-hidden="true" className="my-1 border-t border-brand-blue/10" />
                )}
              </React.Fragment>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderBatteryAccordionMobile = () => (
    <li>
      <button
        type="button"
        onClick={() => setMobileDropdownOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-brand-blueDark hover:bg-brand-surface"
      >
        Battery Packs
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            mobileDropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {mobileDropdownOpen && (
        <ul className="ml-3 mt-1 flex flex-col gap-1 border-l border-brand-blue/10 pl-3">
          {BATTERY_PACK_LINKS.map((item) => (
            <li key={`${item.href}-${item.label}`}>
              <Link
                href={item.href}
                onClick={() => {
                  setOpen(false);
                  setMobileDropdownOpen(false);
                }}
                className="block rounded-lg px-3 py-2 text-sm text-brand-blueDark/80 hover:bg-brand-surface hover:text-brand-blue"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );

  const renderProductsAccordionMobile = () => (
    <li>
      <button
        type="button"
        onClick={() => setMobileProductsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-brand-blueDark hover:bg-brand-surface"
      >
        Products
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            mobileProductsOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {mobileProductsOpen && (
        <ul className="ml-3 mt-1 flex flex-col gap-1 border-l border-brand-blue/10 pl-3">
          {PRODUCT_NAV_LINKS.map((item, idx) => (
            <li key={`${item.href}-${item.label}`}>
              <Link
                href={item.href}
                onClick={() => {
                  setOpen(false);
                  setMobileProductsOpen(false);
                }}
                className={`block rounded-lg px-3 py-2 text-sm hover:bg-brand-surface hover:text-brand-blue ${
                  idx === 0
                    ? "font-semibold text-brand-blueDark"
                    : "text-brand-blueDark/80"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-brand-blue/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label={BRAND.name}
        >
          {/* Circular Logo Container */}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-blue/15 bg-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/gemini-svg.svg"
              alt={BRAND.name}
              width={44}
              height={44}
              priority
              className="h-full w-full object-contain p-0.5"
            />
          </span>

          <span className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-tight text-brand-blueDark">
              involute
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-blue">
              {BRAND.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {beforeBatteryLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-brand-blueDark/80 transition-colors hover:text-brand-blue"
            >
              {link.label}
            </Link>
          ))}

          {renderBatteryDropdownDesktop()}
          {renderProductsDropdownDesktop()}

          {afterProductsLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-brand-blueDark/80 transition-colors hover:text-brand-blue"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-blue/20 text-brand-blueDark md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="border-t border-brand-blue/10 bg-white px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {beforeBatteryLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-blueDark hover:bg-brand-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {renderBatteryAccordionMobile()}
            {renderProductsAccordionMobile()}

            {afterProductsLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-blueDark hover:bg-brand-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="pt-2">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-brand-blue px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-blueDark"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}