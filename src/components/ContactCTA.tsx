"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/content";

export function ContactCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image
          src="/images/products-silk.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]" />
      </div>

      <div className="wrap relative z-10 mx-auto max-w-2xl text-center text-sand-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-display text-5xl font-medium uppercase tracking-[0.22em] sm:text-6xl">{BRAND.name}</p>
          <p className="mt-4 font-sans text-lg italic text-sand-200 sm:text-xl">{BRAND.tagline}</p>
          <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-sand-300 sm:text-base">
            Ready to keep every look locked in? Reach out for orders, wholesale, or stockist inquiries.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${BRAND.email}?subject=${encodeURIComponent("ZAZA inquiry")}`}
              className="inline-flex items-center justify-center rounded-full bg-sand-50 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-white"
            >
              Email us
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-sand-50/40 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-50 transition hover:border-sand-50 hover:bg-white/10"
            >
              View products
            </a>
          </div>
          <p className="mt-6 font-sans text-sm text-sand-300">
            <a href={`mailto:${BRAND.email}`} className="underline-offset-2 hover:underline">
              {BRAND.email}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
