"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { Loader2 } from "lucide-react";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
    if (items.length === 0 && status === "authenticated") {
      router.push("/cart");
    }
  }, [status, items.length, router]);

  const handlePayment = async () => {
    setIsProcessing(true);
    setError("");

    try {
      // 1. Create order on server
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          totalAmount: getTotal(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to initiate checkout");
      }

      // 2. Handle simulated payment if keys are missing
      if (data.simulated) {
        await fetch("/api/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: data.id, status: "PAID" }),
        });
        clearCart();
        router.push("/success");
        return;
      }

      // 3. Initialize Razorpay checkout
      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: "Philia Events",
        description: "Premium Event Booking",
        order_id: data.id,
        handler: async function (response: any) {
          // Verify payment on success
          await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: data.id,
              status: "PAID",
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            }),
          });
          clearCart();
          router.push("/success");
        },
        prefill: {
          name: session?.user?.name || "",
          email: session?.user?.email || "",
        },
        theme: {
          color: "#D4AF37",
        },
      };

      const paymentObject = new (window as any).Razorpay(options);

      paymentObject.on("payment.failed", async function (response: any) {
        await fetch("/api/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: data.id, status: "FAILED" }),
        });
        setError("Payment failed. Please try again.");
        setIsProcessing(false);
      });

      paymentObject.open();

    } catch (err: any) {
      setError(err.message);
      setIsProcessing(false);
    }
  };

  if (status === "loading" || items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="min-h-screen bg-[#0B0C10] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold text-[#F5F5F5] mb-8 text-center">Checkout</h1>

          <div className="bg-[#1F2833] border border-[#D4AF37]/20 rounded-xl p-8">
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6 border-b border-[#D4AF37]/20 pb-4">Order Summary</h2>

            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-[#C0C0C0]">
                  <span>{item.name}</span>
                  <span>₹{item.price.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#D4AF37]/20 pt-4 mb-8 flex justify-between items-center">
              <span className="text-[#F5F5F5] font-bold text-lg">Total Amount</span>
              <span className="text-[#D4AF37] font-serif font-bold text-2xl">
                ₹{getTotal().toLocaleString('en-IN')}
              </span>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg mb-6 text-sm text-center">
                {error}
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full flex items-center justify-center bg-[#D4AF37] text-[#0B0C10] py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-[#F7E7CE] transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...
                </>
              ) : (
                "Pay Securely via Razorpay"
              )}
            </button>
            <p className="text-[#C0C0C0] text-xs text-center mt-4 opacity-70">
              Note: If Razorpay keys are not configured, this will simulate a successful transaction for testing.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
