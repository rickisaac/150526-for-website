"use client";

import { useCartStore } from "@/lib/store/cart";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface ServiceListProps {
  categoryName: string;
  services: {
    id: string;
    name: string;
    description: string;
    price: number;
  }[];
}

export function ServiceList({ categoryName, services }: ServiceListProps) {
  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const handleAdd = (service: any) => {
    addItem({
      id: service.id,
      name: service.name,
      price: service.price,
      categoryName,
    });
    setAddedItems((prev) => ({ ...prev, [service.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [service.id]: false }));
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {services.map((service, index) => {
        const isInCart = items.some(item => item.id === service.id);

        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={service.id}
            className="bg-[#1F2833] border border-[#D4AF37]/20 rounded-xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-colors"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-[#F5F5F5]">{service.name}</h3>
                <span className="text-[#D4AF37] font-serif font-bold whitespace-nowrap ml-4">
                  {formatPrice(service.price)}
                </span>
              </div>
              <p className="text-[#C0C0C0] text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
            </div>

            <button
              onClick={() => handleAdd(service)}
              disabled={isInCart}
              className={`w-full py-3 px-4 rounded-lg flex items-center justify-center font-bold text-sm uppercase tracking-wider transition-all ${
                isInCart
                  ? "bg-[#0B0C10] text-[#C0C0C0] border border-[#C0C0C0]/20 cursor-not-allowed"
                  : addedItems[service.id]
                  ? "bg-green-600 text-white"
                  : "bg-[#D4AF37] text-[#0B0C10] hover:bg-[#F7E7CE]"
              }`}
            >
              {addedItems[service.id] ? (
                <>
                  <Check className="w-4 h-4 mr-2" /> Added to Cart
                </>
              ) : isInCart ? (
                "In Cart"
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" /> Add to Experience
                </>
              )}
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}
