"use client";

import React from "react";
import WhyGodigitifyHero from "./WhyGodigitifyHero";
import WhyGodigitifyJourney from "./WhyGodigitifyJourney";
import WhyGodigitifyFeatures from "./WhyGodigitifyFeatures";
import WhyGodigitifyG360 from "./WhyGodigitifyG360";
import WhyGodigitifyDifferentiator from "./WhyGodigitifyDifferentiator";
import ReviewSection from "../../_components/ReviewSection";
import OtherResource from "../../_components/OtherResource";
import ServicesCTA from "../../products/_components/ServicesCTA";

export default function WhyGodigitifyClientContainer() {
  return (
    <div className="w-full bg-white text-neutral-900 select-text">
      {/* 1. Hero Section + 4 Stat Cards */}
      <WhyGodigitifyHero />

      {/* 2. About Us Section: Left Illustration + Right 4 Checkmarks (Section 21) */}
      <WhyGodigitifyJourney />

      {/* 3. Why Choose Us Section: Your Goals, Our Commitment */}
      <WhyGodigitifyFeatures />

      {/* 4. Our Core Services: 3x2 Grid (G360™ Framework, Card #2 Highlighted) */}
      <WhyGodigitifyG360 />

      {/* 5. Master Differentiator & 6 Intersection Pillars (Section 23) */}
      <WhyGodigitifyDifferentiator />

      {/* 6. Global Client Reviews & Testimonials */}
      <ReviewSection />

      {/* 7. Additional Resources & Engineering Insights */}
      <OtherResource />

      {/* 8. Conversion Call to Action */}
      <ServicesCTA />
    </div>
  );
}
