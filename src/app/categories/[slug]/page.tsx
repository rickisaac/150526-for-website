import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ServiceList } from "./ServiceList";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const category = await prisma.category.findUnique({
    where: { slug: resolvedParams.slug },
    include: { services: true },
  });

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0B0C10] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#F5F5F5] mb-4">
            {category.name}
          </h1>
          <p className="text-[#C0C0C0] text-lg max-w-3xl">
            {category.description}
          </p>
        </div>

        <ServiceList categoryName={category.name} services={category.services} />
      </div>
    </div>
  );
}
