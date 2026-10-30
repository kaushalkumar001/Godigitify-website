"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageLoader from "./PageLoader";
import PageTransition from "./PageTransition";
import { LoaderProvider } from "../../context/LoaderContext";

interface GlobalLayoutProps {
  children: React.ReactNode;
}

export default function GlobalLayout({ children }: GlobalLayoutProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <main className="min-h-screen flex flex-col bg-[#F4F6F9] text-neutral-900">
        {children}
      </main>
    );
  }

  return (
    <LoaderProvider>
      <PageLoader />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </LoaderProvider>
  );
}
