"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Surprises",
    description: "Main character energy only. Mind-blowing, jaw-dropping surprises.",
    image: "https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?q=80&w=1974&auto=format&fit=crop",
    href: "/categories/surprises",
  },
  {
    title: "Décor",
    description: "Aesthetic, Pinterest-worthy event styling. We create immersive environments.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop",
    href: "/categories/decor",
  },
  {
    title: "Special Effects",
    description: "Bring the drama. High-end, cinematic FX to make your event a literal movie.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    href: "/categories/special-effects",
  },
  {
    title: "Complete Services",
    description: "End-to-end, white-glove event production for those who demand perfection.",
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop",
    href: "/categories/complete-services",
  },
];

export function ServicesShowcase() {
  return (
    <section className="py-24 bg-[#1F2833]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] text-sm font-bold tracking-[0.3em] uppercase mb-4">Curated Experiences</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F5F5]">
            Our Signature Services
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Link href={category.href} className="group block relative h-[400px] overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 z-10"></div>
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/50 to-transparent">
                  <h4 className="text-3xl font-serif font-bold text-[#F5F5F5] mb-2">{category.title}</h4>
                  <p className="text-[#C0C0C0] mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {category.description}
                  </p>
                  <div className="flex items-center text-[#D4AF37] font-bold uppercase tracking-widest text-sm">
                    Explore
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/categories" className="inline-block border border-[#D4AF37] text-[#D4AF37] px-8 py-4 uppercase tracking-widest font-bold hover:bg-[#D4AF37] hover:text-[#0B0C10] transition-all">
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
}
