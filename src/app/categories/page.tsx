import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany();

  return (
    <div className="min-h-screen bg-[#0B0C10] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-[#D4AF37] text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Offerings</h1>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F5F5]">
            Curated Experiences
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group block relative h-[400px] bg-[#1F2833] border border-[#D4AF37]/20 rounded-xl overflow-hidden hover:border-[#D4AF37] transition-all duration-500"
            >
              {category.image && (
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/80 to-transparent z-10" />
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-serif font-bold text-[#F5F5F5] mb-2">{category.name}</h3>
                <p className="text-[#C0C0C0] text-sm mb-6 line-clamp-3">
                  {category.description}
                </p>
                <div className="flex items-center text-[#D4AF37] font-bold uppercase tracking-widest text-xs">
                  View Services
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
