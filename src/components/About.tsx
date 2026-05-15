"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-24 bg-[#0B0C10] relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[#D4AF37]/50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[#D4AF37] text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F5F5] mb-8 leading-tight">
              We Don&apos;t Just Plan Events. <br />
              <span className="italic text-[#C0C0C0]">We Architect Core Memories.</span>
            </h3>
            <p className="text-[#C0C0C0] text-lg mb-6 leading-relaxed">
              Philia Events was born from a singular vision: to bring cinematic, ultra-posh aesthetics to life&apos;s most important milestones. We cater to the bold, the romantic, and those who believe that every celebration should feel like main character energy.
            </p>
            <p className="text-[#C0C0C0] text-lg leading-relaxed">
              From viral flashmobs to ethereal low-fog first dances, our curated roster of premium services ensures your event isn&apos;t just attended—it&apos;s experienced.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative h-[600px] w-full"
          >
            <div className="absolute inset-0 border border-[#D4AF37]/30 translate-x-4 translate-y-4"></div>
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
              alt="Luxury Event Setup"
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
