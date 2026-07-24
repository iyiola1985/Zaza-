"use client";

import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Lookbook } from "@/components/Lookbook";
import { Navbar } from "@/components/Navbar";
import { NudeShades } from "@/components/NudeShades";
import { Products } from "@/components/Products";
import { Ritual } from "@/components/Ritual";

export function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 overflow-x-clip">
        <Hero />
        <Products />
        <NudeShades />
        <Ritual />
        <Lookbook />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
