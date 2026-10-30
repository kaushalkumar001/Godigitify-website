import React from "react";
import type { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutFounder from "./_components/AboutFounder";
import AboutStats from "./_components/AboutStats";
import AboutCards from "./_components/AboutCards";
import ReviewSection from "../_components/ReviewSection";
import ProductsCTA from "../products/_components/ProductsCTA";

export const metadata: Metadata = {
  title: "About Godigitify™ | Transforming Ideas Into Intelligent Growth",
  description:
    "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our founders and explore our philosophy of precision, craftsmanship, and AI excellence.",
  alternates: {
    canonical: "https://godigitify.com/about",
  },
  openGraph: {
    title: "About Godigitify™ | Transforming Ideas Into Intelligent Growth",
    description:
      "Discover how Godigitify™ engineers tomorrow's digital capabilities. Meet our founders and explore our philosophy of precision, craftsmanship, and AI excellence.",
    url: "https://godigitify.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white text-neutral-900 pt-28 sm:pt-32 pb-0 min-h-screen">
      <AboutHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <AboutFounder />
      </div>
      <AboutStats />
      <AboutCards />
      <ReviewSection />
      <ProductsCTA/>
    </div>
  );
}
