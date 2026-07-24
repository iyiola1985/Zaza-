"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/content";
import { asset } from "@/lib/asset";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-sand-wash">
      <div className="absolute inset-0">
        <Image
          src={asset("/images/soft-touch.png")}
          alt="ZAZA body adhesive roll-on and precision tube"
          fill
          priority
          className="object-cover object-[center_30%] opacity-95 sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nude-50 via-nude-100/92 to-nude-peach/15 sm:via-nude-100/80 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-nude-400/50 via-transparent to-nude-blush/30" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply [background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28 sm:justify-center sm:pb-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mb-6 h-px w-12 bg-nude-600/60 sm:w-16"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="eyebrow mb-4"
        >
          Body fabric glue · modern luxury
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-6xl font-medium uppercase leading-[0.9] tracking-[0.22em] text-nude-900 sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          {BRAND.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="tagline mt-6 max-w-md text-lg sm:text-xl"
        >
          {BRAND.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="body-copy mt-4 max-w-sm text-sm sm:text-base"
        >
          Soft nude packaging. Quiet confidence. Fashion that stays exactly where you put it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.46 }}
          className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap"
        >
          <a href="#products" className="btn-primary w-full sm:w-auto">
            Shop the collection
          </a>
          <a href="#shades" className="btn-ghost w-full sm:w-auto">
            Explore nude shades
          </a>
        </motion.div>
      </div>
    </section>
  );
}
