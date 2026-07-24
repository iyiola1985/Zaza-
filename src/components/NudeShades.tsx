"use client";

import { motion } from "framer-motion";

const SHADES = [
  { name: "Porcelain", hex: "#FBF6F2", className: "bg-nude-50" },
  { name: "Blush", hex: "#E8C9BA", className: "bg-nude-blush" },
  { name: "Peach", hex: "#E5C4B0", className: "bg-nude-peach" },
  { name: "Sand rose", hex: "#D9B0A0", className: "bg-nude-rose" },
  { name: "Classic", hex: "#C4A088", className: "bg-nude-500" },
  { name: "Cocoa", hex: "#A67C68", className: "bg-nude-cocoa" },
  { name: "Deep", hex: "#8B6554", className: "bg-nude-deep" },
  { name: "Espresso", hex: "#5C4738", className: "bg-nude-900" },
];

export function NudeShades() {
  return (
    <section id="shades" className="relative overflow-hidden bg-nude-silk py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(253,249,245,0.5),transparent_50%)]" />

      <div className="wrap relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-nude-800/75">The palette</p>
          <h2 className="section-title mt-3 text-nude-900">Nude in every shade</h2>
          <p className="body-copy mx-auto mt-4 max-w-lg text-nude-800/90">
            From porcelain soft to espresso deep — a quiet spectrum of skin-kind luxury.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-14 overflow-hidden rounded-[1.75rem] ring-1 ring-white/35 sm:mt-16 sm:rounded-[2rem]"
        >
          <div className="grid grid-cols-4 sm:grid-cols-8">
            {SHADES.map((shade) => (
              <div key={shade.name} className="group relative">
                <div className={`aspect-[3/5] w-full sm:aspect-[2/5] ${shade.className}`} />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-nude-900/55 to-transparent px-2 pb-3 pt-10 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                  <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-nude-50 sm:text-[10px]">
                    {shade.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <p className="mx-auto mt-8 max-w-md text-center font-sans text-[11px] uppercase tracking-[0.2em] text-nude-700/80">
          Soft light · Quiet confidence · Modern luxury
        </p>
      </div>
    </section>
  );
}
