"use client";

import { useState } from "react";
import { BRAND } from "@/lib/content";

const LINKS = [
  { href: "#products", label: "Shop" },
  { href: "#ritual", label: "How it works" },
  { href: "#shades", label: "Shades" },
  { href: "#look", label: "The look" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-nude-300/35 bg-nude-50/70 backdrop-blur-xl">
      <div className="wrap flex items-center justify-between gap-4 py-3.5 sm:py-4">
        <a
          href="#top"
          className="brand-mark text-lg tracking-[0.36em] sm:text-xl"
          onClick={() => setOpen(false)}
        >
          {BRAND.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-nude-700 transition hover:text-nude-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#products" className="btn-primary hidden py-2.5 text-[10px] md:inline-flex">
          Shop ZAZA
        </a>

        <button
          type="button"
          className="inline-flex rounded-full border border-nude-400/50 bg-nude-100/80 p-2 text-nude-800 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-nude-300/60 bg-nude-100 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-nude-800"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="#products" className="btn-primary mt-2 w-full" onClick={() => setOpen(false)}>
              Shop ZAZA
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
