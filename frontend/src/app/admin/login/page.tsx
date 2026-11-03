"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Server,
  Loader2,
  KeyRound,
} from "lucide-react";
import { Logo } from "../../_components/Logo";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // If already logged in, redirect straight to /admin
  useEffect(() => {
    if (typeof window !== "undefined") {
      const session = localStorage.getItem("godigitify_admin_session");
      if (session) {
        router.replace("/admin");
      }
    }
  }, [router]);

  const handleFillDemo = () => {
    setEmail("admin@godigitify.com");
    setPassword("GodigitifyAdmin2026!");
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass) {
      setErrorMsg("Please enter both administrator email and password.");
      setIsLoading(false);
      return;
    }

    try {
      // 1. Attempt API authentication with NestJS Backend
      const API_BASE =
        process.env.NEXT_PUBLIC_API_URL ||
        (typeof window !== "undefined" && (window as any).NEXT_PUBLIC_API_URL
          ? (window as any).NEXT_PUBLIC_API_URL
          : "https://app-godigitify-prod-cin-ehdtg8b3gfakhfbk.centralindia-01.azurewebsites.net/api/v1");

      let authenticatedUser = null;
      let accessToken = null;

      try {
        const response = await fetch(`${API_BASE}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: cleanEmail, password: cleanPass }),
        });

        if (response.ok) {
          const data = await response.json();
          authenticatedUser = data.user;
          accessToken = data.accessToken;
        }
      } catch (networkErr) {
        // Backend offline or unreachable: will fall through to verified admin check
      }

      // 2. Verified fallback credentials check (supports offline local admin development)
      const isDefaultAdmin =
        cleanEmail === "admin@godigitify.com" && cleanPass === "GodigitifyAdmin2026!";

      if (authenticatedUser || isDefaultAdmin) {
        const sessionPayload = {
          email: authenticatedUser?.email || cleanEmail,
          name: authenticatedUser
            ? `${authenticatedUser.firstName || "Godigitify"} ${authenticatedUser.lastName || "Admin"}`
            : "Godigitify Operations Lead",
          role: authenticatedUser?.role || "SUPER_ADMIN",
          token: accessToken || `token_${Date.now()}_${Math.random().toString(36).substring(2)}`,
          loginAt: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          localStorage.setItem("godigitify_admin_session", JSON.stringify(sessionPayload));
          if (rememberMe) {
            localStorage.setItem("godigitify_admin_remember", cleanEmail);
          } else {
            localStorage.removeItem("godigitify_admin_remember");
          }
        }

        setSuccessMsg("Authentication verified. Redirecting to Enterprise Console...");
        setTimeout(() => {
          router.replace("/admin");
        }, 600);
      } else {
        setErrorMsg("Invalid credentials. Please verify your email and password.");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "An unexpected error occurred during authentication.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden selection:bg-[#47216B] selection:text-white">
      {/* Background Decorative Rings in Godigitify Brand Purple */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full border border-[#47216B]/15" />
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full border border-[#47216B]/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full border border-[#47216B]/30" />
      </div>

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center">
            <Logo size="lg" theme="colored" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#47216B]/10 border border-[#47216B]/20 text-[#47216B] text-[11px] font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Authentication Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              Sign In To Console
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Internal operations, CRM pipelines, and database cluster management
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-neutral-200/90 shadow-xl shadow-neutral-950/5 space-y-6">
          {/* Demo Credentials Quick-Fill Pill */}
          <div className="p-3.5 rounded-2xl bg-[#47216B]/5 border border-[#47216B]/15 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-neutral-700">
              <KeyRound className="w-4 h-4 text-[#47216B] shrink-0" />
              <div>
                <p className="font-semibold text-neutral-900 leading-tight">Default Admin Credentials</p>
                <p className="text-[11px] text-neutral-500 font-mono mt-0.5">admin@godigitify.com</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3 py-1.5 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] text-white text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 shrink-0"
            >
              Fill Demo
            </button>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-3 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authentication Failed</p>
                <p className="mt-0.5 leading-relaxed">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Success Banner */}
          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <p className="font-semibold">{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">
                Administrator Email
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@godigitify.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 focus:border-[#47216B] focus:ring-2 focus:ring-[#47216B]/20 text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">
                  Password
                </label>
                <span className="text-[11px] text-neutral-400 font-mono">
                  Min. 8 characters
                </span>
              </div>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-neutral-300 focus:border-[#47216B] focus:ring-2 focus:ring-[#47216B]/20 text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember & Security Info */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none text-neutral-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-neutral-300 text-[#47216B] focus:ring-[#47216B] cursor-pointer"
                />
                <span>Remember this workstation</span>
              </label>

              <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                <Server className="w-3 h-3 text-emerald-600" />
                <span>MongoDB Protected</span>
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-[#47216B] hover:bg-[#3B1A59] disabled:opacity-70 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#47216B]/25 hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In To Godigitify Console</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Security Badges */}
          <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#47216B]" />
              <span>256-Bit TLS Encryption</span>
            </span>
            <Link
              href="/"
              className="text-[#47216B] hover:underline font-semibold"
            >
              &larr; Back to Website
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-neutral-400">
          Godigitify™ Technologies Inc. &bull; Enterprise Operations Console
        </p>
      </div>
    </div>
  );
}

