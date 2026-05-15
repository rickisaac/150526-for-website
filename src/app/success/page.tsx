import Link from "next/link";
import { CheckCircle, Calendar } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full bg-[#1F2833] border border-[#D4AF37]/30 rounded-2xl p-8 text-center shadow-[0_0_50px_rgba(212,175,55,0.1)]">
        <div className="w-20 h-20 mx-auto bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
        </div>

        <h1 className="text-3xl font-serif font-bold text-[#F5F5F5] mb-4">
          Booking Confirmed
        </h1>

        <p className="text-[#C0C0C0] mb-8 leading-relaxed">
          Thank you for choosing Philia Events. Your payment was successful and your ultra-premium experience has been secured.
        </p>

        <div className="bg-[#0B0C10] border border-[#D4AF37]/10 rounded-lg p-6 mb-8 text-left">
          <h3 className="text-[#F5F5F5] font-bold mb-2 flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-[#D4AF37]" /> What happens next?
          </h3>
          <p className="text-[#C0C0C0] text-sm leading-relaxed">
            Our dedicated aesthetic architects will reach out to you within 24 hours to discuss the intricate details of your event and begin crafting your masterpiece.
          </p>
        </div>

        <Link
          href="/"
          className="inline-block w-full bg-[#D4AF37] text-[#0B0C10] py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-[#F7E7CE] transition-all"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
