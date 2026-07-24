"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-sand-wash">
      <div className="absolute inset-0">
        <Image
          src="/images/soft-touch.png"
          alt="ZAZA body adhesive roll-on and precision tube"
          fill
          priority
          className="object-cover object-[center_30%] opacity-90 sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sand-50 via-sand-50/85 to-sand-50/25 sm:via-sand-50/70 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-200/80 via-transparent to-sand-50/40" />
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-4 font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-ink-muted sm:text-[11px]"
        >
          Body fabric glue
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="font-display text-6xl font-medium uppercase leading-[0.92] tracking-[0.18em] text-ink sm:text-7xl md:text-8xl lg:text-9xl"
        >
          {BRAND.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="tagline mt-5 max-w-md"
        >
          {BRAND.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="body-copy mt-4 max-w-sm text-sm sm:text-base"
        >
          The quiet hold behind outfits that stay exactly where you put them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44 }}
          className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap"
        >
          <a href="#products" className="btn-primary w-full sm:w-auto">
            Shop the collection
          </a>
          <a href="#ritual" className="btn-ghost w-full sm:w-auto">
            How it works
          </a>
        </motion.div>
      </div>
    </section>
  );
}
