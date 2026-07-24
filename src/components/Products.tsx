"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/content";
import { asset } from "@/lib/asset";

export function Products() {
  return (
    <section id="products" className="relative overflow-hidden bg-nude-100 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-nude-blush/40 to-transparent" />
      <div className="wrap relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The collection</p>
          <h2 className="section-title mt-3">Made to stay with you</h2>
          <p className="body-copy mx-auto mt-4 max-w-lg">
            Soft-nude packaging in every shade of calm. Serious hold. Choose roll-on glide or precision tip — or take both
            home.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-6">
          {PRODUCTS.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group min-w-0"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-nude-200/70 ring-1 ring-nude-300/60 sm:rounded-3xl">
                <Image
                  src={asset(product.image)}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mt-5 space-y-2 px-0.5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-nude-600">
                  {product.size}
                </p>
                <h3 className="font-display text-2xl font-medium tracking-tight text-nude-900">{product.name}</h3>
                <p className="body-copy text-sm">{product.blurb}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-14">
          <a href="#contact" className="btn-primary">
            Ask for availability
          </a>
        </div>
      </div>
    </section>
  );
}
