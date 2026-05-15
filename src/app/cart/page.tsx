"use client";

import { useCartStore } from "@/lib/store/cart";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Trash2, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, getTotal } = useCartStore();
  const { data: session } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = async () => {
    if (!session) {
      router.push("/login?callbackUrl=/cart");
      return;
    }

    // Will implement actual checkout in the next step
    router.push("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#0B0C10] flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl font-serif font-bold text-[#F5F5F5] mb-4">Your Experience is Empty</h2>
        <p className="text-[#C0C0C0] mb-8 text-center max-w-md">
          You haven&apos;t selected any services yet. Browse our curated categories to start building your unforgettable event.
        </p>
        <button
          onClick={() => router.push("/categories")}
          className="bg-[#D4AF37] text-[#0B0C10] px-8 py-3 font-bold uppercase tracking-widest hover:bg-[#F7E7CE] transition-all"
        >
          Explore Services
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0C10] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-[#F5F5F5] mb-12">Review Your Experience</h1>

        <div className="bg-[#1F2833] border border-[#D4AF37]/20 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 md:p-8 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#D4AF37]/10 last:border-0 last:pb-0 gap-4">
                <div className="flex-1">
                  <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-1 block">
                    {item.categoryName}
                  </span>
                  <h3 className="text-xl font-bold text-[#F5F5F5]">{item.name}</h3>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <span className="text-[#F5F5F5] font-serif text-lg">
                    {formatPrice(item.price)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-300 p-2 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#0B0C10]/50 p-6 md:p-8 border-t border-[#D4AF37]/20 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-[#C0C0C0] text-sm uppercase tracking-widest mb-1">Total Investment</p>
              <p className="text-3xl font-serif font-bold text-[#D4AF37]">{formatPrice(getTotal())}</p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isLoading}
              className="w-full md:w-auto flex items-center justify-center bg-[#D4AF37] text-[#0B0C10] px-10 py-4 font-bold uppercase tracking-widest hover:bg-[#F7E7CE] transition-all disabled:opacity-50"
            >
              {isLoading ? "Processing..." : session ? "Proceed to Checkout" : "Sign In to Checkout"}
              {!isLoading && <ArrowRight className="ml-2 w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
