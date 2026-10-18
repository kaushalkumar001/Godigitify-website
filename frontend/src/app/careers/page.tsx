"use client";

import React, { useState, useEffect } from "react";
import CareersHero from "./_components/CareersHero";
import CareersCategories from "./_components/CareersCategories";
import CareersOpenings from "./_components/CareersOpenings";
import ProductsCTA from "../products/_components/ProductsCTA";

export default function CareersPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const openingsElement = document.getElementById("openings");
    if (openingsElement) {
      openingsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#EBECEE] text-white min-h-screen">
      {/* 1. Hero Section */}
      <CareersHero />

      {/* 2. Disiplines & Categories (12 Teams) */}
      <CareersCategories
        selectedCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 3. Open Positions Board */}
      <CareersOpenings initialCategory={activeCategory} />

      {/* 4. Bottom CTA Section */}
      <ProductsCTA/>

    </div>
  );
}
