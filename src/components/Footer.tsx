import Link from "next/link";
import { Crown } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B0C10] border-t border-[#D4AF37]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Crown className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-2xl font-serif font-bold text-[#F5F5F5] tracking-widest">
                PHILIA
              </span>
            </Link>
            <p className="text-[#C0C0C0] max-w-sm text-sm leading-relaxed">
              Elevating moments into masterpieces. Philia Events is the premier luxury event management company specializing in breathtaking surprises, immaculate décor, and cinematic experiences.
            </p>
          </div>

          <div>
            <h3 className="text-[#F5F5F5] font-serif font-bold mb-6 tracking-wider">EXPERIENCES</h3>
            <ul className="space-y-4">
              <li><Link href="/categories/surprises" className="text-[#C0C0C0] hover:text-[#D4AF37] text-sm transition-colors">Surprises</Link></li>
              <li><Link href="/categories/decor" className="text-[#C0C0C0] hover:text-[#D4AF37] text-sm transition-colors">Décor</Link></li>
              <li><Link href="/categories/special-effects" className="text-[#C0C0C0] hover:text-[#D4AF37] text-sm transition-colors">Special Effects</Link></li>
              <li><Link href="/categories/rentals" className="text-[#C0C0C0] hover:text-[#D4AF37] text-sm transition-colors">Rentals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#F5F5F5] font-serif font-bold mb-6 tracking-wider">CONNECT</h3>
            <p className="text-[#C0C0C0] text-sm">hello@philiaevents.com</p>
            <p className="text-[#C0C0C0] text-sm mt-2">+1 (800) LUX-EVENT</p>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#C0C0C0]/60 text-xs">
            © {new Date().getFullYear()} Philia Events. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-[#C0C0C0]/60 hover:text-[#D4AF37] text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-[#C0C0C0]/60 hover:text-[#D4AF37] text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
