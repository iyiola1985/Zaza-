"use client";

import { motion } from "framer-motion";

const SHADES = [
  { name: "Porcelain nude", hex: "#FBF6F2", className: "bg-nude-50" },
  { name: "Soft blush", hex: "#E8C9BA", className: "bg-nude-blush" },
  { name: "Peach nude", hex: "#E5C4B0", className: "bg-nude-peach" },
  { name: "Sand rose", hex: "#D9B0A0", className: "bg-nude-rose" },
  { name: "Classic nude", hex: "#C4A088", className: "bg-nude-500" },
  { name: "Warm cocoa", hex: "#A67C68", className: "bg-nude-cocoa" },
  { name: "Deep nude", hex: "#8B6554", className: "bg-nude-deep" },
  { name: "Espresso nude", hex: "#5C4738", className: "bg-nude-900" },
];

export function NudeShades() {
  return (
    <section id="shades" className="relative overflow-hidden bg-nude-silk py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(253,249,245,0.45),transparent_45%)]" />

      <div className="wrap relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-nude-800/80">The palette</p>
          <h2 className="section-title mt-3 text-nude-900">Nude in every shade</h2>
          <p className="body-copy mx-auto mt-4 max-w-lg text-nude-800/90">
            From porcelain soft to espresso deep — ZAZA lives in the nude family. Soft. Warm. Always skin-kind.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:mt-16 sm:grid-cols-4 sm:gap-5">
          {SHADES.map((shade, i) => (
            <motion.div
              key={shade.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="overflow-hidden rounded-2xl border border-white/40 bg-nude-50/50 shadow-[0_12px_40px_rgba(92,71,56,0.12)] backdrop-blur-sm"
            >
              <div className={`h-24 w-full sm:h-28 ${shade.className}`} />
              <div className="space-y-1 px-3 py-3 sm:px-4">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-nude-800">{shade.name}</p>
                <p className="font-sans text-[11px] tracking-wide text-nude-600">{shade.hex}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:mt-12 sm:gap-3">
          {SHADES.map((shade) => (
            <span
              key={`chip-${shade.name}`}
              title={shade.name}
              className={`shade-chip ${shade.className}`}
              aria-label={shade.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
