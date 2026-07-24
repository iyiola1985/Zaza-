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
          className="object-cover object-[center_28%] opacity-[0.97] sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nude-50 via-nude-50/88 to-transparent sm:via-nude-100/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-nude-300/55 via-transparent to-nude-blush/25" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-end pb-20 pt-28 sm:justify-center sm:pb-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 h-px w-14 origin-left bg-nude-700/50 sm:mb-10 sm:w-20"
        />

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl font-medium uppercase leading-[0.88] tracking-[0.26em] text-nude-900 sm:text-7xl md:text-8xl lg:text-[7.75rem]"
        >
          {BRAND.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="tagline mt-7 max-w-md text-lg sm:mt-8 sm:text-xl"
        >
          {BRAND.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36 }}
          className="body-copy mt-4 max-w-xs text-sm sm:max-w-sm sm:text-base"
        >
          Soft-nude body adhesive for fashion that stays exactly where you put it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.46 }}
          className="mt-11 flex flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-8"
        >
          <a href="#products" className="btn-primary">
            Shop the collection
          </a>
          <a
            href="#shades"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-nude-700 transition hover:text-nude-900"
          >
            Explore shades
          </a>
        </motion.div>
      </div>
    </section>
  );
}
