"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json();
        throw new Error(result.message || "Something went wrong");
      }

      const signInResult = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (signInResult?.error) {
        throw new Error(signInResult.error);
      }

      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full bg-[#1F2833] p-8 rounded-2xl shadow-2xl border border-[#D4AF37]/20"
      >
        <h2 className="text-3xl font-bold text-center text-[#F5F5F5] mb-2 font-serif">Create Account</h2>
        <p className="text-center text-[#C0C0C0] mb-8">Join the ultra-premium experience</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[#C0C0C0] text-sm mb-2" htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              required
              className="w-full bg-[#0B0C10] text-[#F5F5F5] border border-[#D4AF37]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-[#C0C0C0] text-sm mb-2" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              required
              className="w-full bg-[#0B0C10] text-[#F5F5F5] border border-[#D4AF37]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-[#C0C0C0] text-sm mb-2" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              className="w-full bg-[#0B0C10] text-[#F5F5F5] border border-[#D4AF37]/30 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#D4AF37] text-[#0B0C10] font-bold py-3 px-4 rounded-lg hover:bg-[#F7E7CE] transition-all disabled:opacity-50"
          >
            {isLoading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center space-x-4">
          <div className="flex-1 border-t border-[#C0C0C0]/20"></div>
          <p className="text-[#C0C0C0] text-sm">OR</p>
          <div className="flex-1 border-t border-[#C0C0C0]/20"></div>
        </div>

        <button
          onClick={handleGoogleSignIn}
          className="mt-6 w-full bg-white text-black font-semibold py-3 px-4 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Sign up with Google
        </button>

        <p className="mt-8 text-center text-[#C0C0C0] text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-[#D4AF37] hover:text-[#F7E7CE] transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
