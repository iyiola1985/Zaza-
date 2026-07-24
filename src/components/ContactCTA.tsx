"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/content";
import { asset } from "@/lib/asset";

export function ContactCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image src={asset("/images/products-silk.png")} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-nude-dusk" />
        <div className="absolute inset-0 bg-nude-900/45" />
      </div>

      <div className="wrap relative z-10 mx-auto max-w-2xl text-center text-nude-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-display text-5xl font-medium uppercase tracking-[0.22em] sm:text-6xl">{BRAND.name}</p>
          <p className="mt-4 font-sans text-lg italic text-nude-200 sm:text-xl">{BRAND.tagline}</p>
          <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-nude-200/90 sm:text-base">
            Ready to keep every look locked in? Reach out for orders, wholesale, or stockist inquiries.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${BRAND.email}?subject=${encodeURIComponent("ZAZA inquiry")}`}
              className="inline-flex items-center justify-center rounded-full bg-nude-100 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-nude-900 transition hover:bg-nude-50"
            >
              Email us
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-nude-200/50 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-nude-50 transition hover:border-nude-100 hover:bg-nude-800/40"
            >
              View products
            </a>
          </div>
          <p className="mt-6 font-sans text-sm text-nude-300">
            <a href={`mailto:${BRAND.email}`} className="underline-offset-2 hover:underline">
              {BRAND.email}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
