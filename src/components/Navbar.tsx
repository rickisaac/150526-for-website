"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, Crown, User, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { data: session } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0B0C10]/90 backdrop-blur-md border-b border-[#D4AF37]/20 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group">
            <Crown className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-serif font-bold text-[#F5F5F5] tracking-widest">
              PHILIA
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/categories" className="text-[#C0C0C0] hover:text-[#D4AF37] transition-colors text-sm uppercase tracking-wider font-medium">
              Services
            </Link>
            <Link href="/about" className="text-[#C0C0C0] hover:text-[#D4AF37] transition-colors text-sm uppercase tracking-wider font-medium">
              Philosophy
            </Link>
            <Link href="/portfolio" className="text-[#C0C0C0] hover:text-[#D4AF37] transition-colors text-sm uppercase tracking-wider font-medium">
              Portfolio
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {session ? (
              <div className="flex items-center space-x-4">
                <Link href="/cart" className="text-[#C0C0C0] hover:text-[#D4AF37] transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                </Link>
                <div className="relative group cursor-pointer">
                  <div className="flex items-center space-x-2 text-[#C0C0C0] hover:text-[#D4AF37] transition-colors">
                    <User className="w-5 h-5" />
                    <span className="text-sm font-medium">{session.user?.name?.split(' ')[0]}</span>
                  </div>
                  <div className="absolute right-0 mt-2 w-48 bg-[#1F2833] border border-[#D4AF37]/20 rounded-lg shadow-xl py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-[#C0C0C0] hover:text-[#D4AF37] hover:bg-[#0B0C10]">Profile</Link>
                    <button onClick={() => signOut()} className="w-full text-left px-4 py-2 text-sm text-[#C0C0C0] hover:text-red-400 hover:bg-[#0B0C10]">Sign Out</button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/login" className="px-6 py-2 bg-[#D4AF37] text-[#0B0C10] text-sm font-bold uppercase tracking-wider rounded-none hover:bg-[#F7E7CE] transition-all">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#C0C0C0] hover:text-[#D4AF37]">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B0C10] border-b border-[#D4AF37]/20"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link href="/categories" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#C0C0C0] hover:text-[#D4AF37] text-lg uppercase tracking-wider py-2">Services</Link>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#C0C0C0] hover:text-[#D4AF37] text-lg uppercase tracking-wider py-2">Philosophy</Link>
              <Link href="/portfolio" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#C0C0C0] hover:text-[#D4AF37] text-lg uppercase tracking-wider py-2">Portfolio</Link>
              <div className="pt-4 border-t border-[#D4AF37]/10">
                {session ? (
                  <>
                    <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#C0C0C0] hover:text-[#D4AF37] py-2">Profile</Link>
                    <Link href="/cart" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#C0C0C0] hover:text-[#D4AF37] py-2">Cart</Link>
                    <button onClick={() => { signOut(); setIsMobileMenuOpen(false); }} className="block w-full text-left text-red-400 py-2">Sign Out</button>
                  </>
                ) : (
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block text-center w-full bg-[#D4AF37] text-[#0B0C10] font-bold py-3 uppercase tracking-wider">Sign In</Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
