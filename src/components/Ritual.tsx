"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { STEPS, USE_CASES } from "@/lib/content";

export function Ritual() {
  return (
    <section id="ritual" className="relative overflow-hidden bg-nude-glow py-20 sm:py-28">
      <div className="wrap grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative min-w-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
          >
            <Image
              src="/images/hero-box.png"
              alt="ZAZA body adhesive packaging"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        <div className="min-w-0">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-metal sm:text-[11px]">
            The ritual
          </p>
          <h2 className="section-title mt-3">Three steps. Zero slips.</h2>
          <p className="body-copy mt-4 max-w-md">
            Built for fashion that moves with you — not against you. Quick to apply. Easy to trust.
          </p>

          <ol className="mt-10 space-y-8">
            {STEPS.map((item, i) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex gap-4 sm:gap-5"
              >
                <span className="font-display text-2xl font-medium text-nude-deep sm:text-3xl">{item.step}</span>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{item.title}</h3>
                  <p className="body-copy mt-1 text-sm sm:text-base">{item.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {USE_CASES.map((use) => (
              <div key={use.title} className="border-t border-ink/10 pt-4">
                <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink">{use.title}</h4>
                <p className="body-copy mt-2 text-sm">{use.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
