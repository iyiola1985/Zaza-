"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/lib/asset";

const LOOKS = [
  { src: "/images/unboxing.png", alt: "ZAZA gift unboxing with rose-gold accents", span: "md:col-span-2" },
  { src: "/images/eco-box.png", alt: "ZAZA open and closed product boxes" },
  { src: "/images/peach-box.png", alt: "ZAZA peach packaging set" },
  { src: "/images/bloom.png", alt: "ZAZA box with dried florals" },
  { src: "/images/gift-set.png", alt: "ZAZA celebratory gift set on marble" },
  { src: "/images/products-silk.png", alt: "ZAZA roll-on and tube on silk", span: "md:col-span-2" },
];

export function Lookbook() {
  return (
    <section id="look" className="relative overflow-hidden bg-nude-50 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,201,186,0.45),transparent_55%)]" />
      <div className="wrap relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The look</p>
          <h2 className="section-title mt-3">Packaging that feels like the product</h2>
          <p className="body-copy mx-auto mt-4 max-w-lg">
            Nude tones. Soft light. Modern luxury — designed to sit beautifully on your shelf and in your bag.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-1.5 sm:mt-16 sm:gap-2 md:grid-cols-4 md:gap-2.5">
          {LOOKS.map((shot, i) => (
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`relative aspect-[4/5] overflow-hidden bg-nude-200/40 ${shot.span ?? ""}`}
            >
              <Image
                src={asset(shot.src)}
                alt={shot.alt}
                fill
                className="object-cover transition duration-[900ms] ease-out hover:scale-[1.03]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
