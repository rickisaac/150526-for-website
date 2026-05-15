"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Select Your Vision",
    description: "Browse our curated list of ultra-premium services, from flashmobs to low fog dances. Build your dream experience.",
  },
  {
    number: "02",
    title: "Secure & Consult",
    description: "Book instantly online. Our aesthetic architects will follow up to tailor the details perfectly to your vibe.",
  },
  {
    number: "03",
    title: "Experience The Magic",
    description: "Show up and be the main character. We handle every detail, ensuring flawless, cinematic execution.",
  },
];

export function Timeline() {
  return (
    <section className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-[#D4AF37] text-sm font-bold tracking-[0.3em] uppercase mb-4">The Process</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F5F5]">
            How It Works
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-[#D4AF37]/30 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 mx-auto bg-[#1F2833] border-2 border-[#D4AF37] rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
                <span className="text-3xl font-serif font-bold text-[#D4AF37]">{step.number}</span>
              </div>
              <h4 className="text-2xl font-serif font-bold text-[#F5F5F5] mb-4">{step.title}</h4>
              <p className="text-[#C0C0C0] leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
