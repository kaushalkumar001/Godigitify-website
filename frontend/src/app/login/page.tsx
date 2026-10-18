"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "../_components/Logo";
import { ArrowRight, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isMagicLink, setIsMagicLink] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Demo Authentication: Redirecting to Godigitify Studio Dashboard...");
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-center mb-8">
          <Logo size="lg" theme="dark" />
        </div>

        <div className="bg-neutral-950 border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Welcome back
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Log in to manage your websites, stores, and bookings.
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <button
              type="button"
              onClick={() => alert("Google SSO Demo")}
              className="w-full flex items-center justify-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.3-.8-.4-1.8-.4-2.8s.1-2 .4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={() => alert("Apple SSO Demo")}
              className="w-full flex items-center justify-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.66-7.83-11.92-14.36-5.65-8.68-10.23-18.72-13.75-30.13-3.52-11.41-5.28-22.18-5.28-32.31 0-14.37 3.59-26.4 10.77-36.1 7.18-9.7 16.42-14.65 27.72-14.86 4.35 0 9.29 1.15 14.82 3.46 5.53 2.31 9.4 3.52 11.61 3.63 2.22 0 6.27-1.32 12.16-3.95 5.89-2.63 11.13-3.84 15.72-3.63 11.48.55 20.9 4.67 28.27 12.37-10.03 6.08-14.94 14.57-14.73 25.48.21 8.47 3.42 15.69 9.63 21.65 6.21 5.96 13.62 9.28 22.23 9.96-2.02 6.08-4.57 12.43-7.66 19.07zM119.22 33.7c0-7.39 2.65-14.4 7.95-21.03 5.3-6.63 11.89-10.84 19.78-12.63.85 7.17-1.38 14.19-6.69 21.07-5.3 6.87-11.97 10.9-20.02 12.09-.34-.5-.68-.89-1.02-1.5z" />
              </svg>
              <span>Continue with Apple</span>
            </button>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-3 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
              Or with email
            </span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-neutral-300 block mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-neutral-900 border border-white/15 focus:border-white text-white pl-10 pr-4 py-3 rounded-lg text-xs sm:text-sm focus:outline-none transition-colors"
                />
              </div>
            </div>

            {!isMagicLink && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-neutral-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsMagicLink(true)}
                    className="text-[11px] text-neutral-400 hover:text-white"
                  >
                    Use Magic Link instead?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900 border border-white/15 focus:border-white text-white pl-10 pr-4 py-3 rounded-lg text-xs sm:text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 mt-2"
            >
              <span>{isMagicLink ? "Send Magic Login Link" : "Sign In to Godigitify"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center mt-6 pt-6 border-t border-white/10 text-xs text-neutral-400">
            Don&apos;t have an account yet?{" "}
            <Link href="/get-started" className="text-white hover:underline font-semibold">
              Create one free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
