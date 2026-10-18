"use client";

import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageLoader from "./PageLoader";
import PageTransition from "./PageTransition";
import { LoaderProvider } from "../../context/LoaderContext";

interface GlobalLayoutProps {
  children: React.ReactNode;
}

export default function GlobalLayout({ children }: GlobalLayoutProps) {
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
