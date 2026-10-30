"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  getSolutionContent,
  SolutionContent,
  DEFAULT_SOLUTION_KEY,
} from "./solutionsContentData";
import SolutionsHero from "./SolutionsHero";
import FlowSolutions from "./FlowSolutions";
import DeliverSolutions from "./DeliverSolutions";
import ReviewSection from "../../_components/ReviewSection";
import OtherServices from "../../products/_components/OtherServices";
import FAQProducts from "../../products/_components/FAQProducts";
import SolutionsCTA from "./SolutionsCTA";
import WhyGodigitify from "./WhyGodigitify";

export default function SolutionsClientContainer() {
  const [activeHash, setActiveHash] = useState<string>(DEFAULT_SOLUTION_KEY);

  const updateHashFromLocation = useCallback(() => {
    if (typeof window === "undefined") return;
    const rawHash = window.location.hash.replace("#", "").toLowerCase().trim();
    const current = rawHash || DEFAULT_SOLUTION_KEY;

    setActiveHash((prev) => {
      if (prev !== current) {
        // Smooth scroll to top when a new solution is selected
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 50);
        return current;
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    // Initial sync
    updateHashFromLocation();

    // Fast polling + event listeners for instant reactivity
    const interval = setInterval(updateHashFromLocation, 80);

    window.addEventListener("hashchange", updateHashFromLocation);
    window.addEventListener("popstate", updateHashFromLocation);
    window.addEventListener("click", updateHashFromLocation);

    return () => {
      clearInterval(interval);
      window.removeEventListener("hashchange", updateHashFromLocation);
      window.removeEventListener("popstate", updateHashFromLocation);
      window.removeEventListener("click", updateHashFromLocation);
    };
  }, [updateHashFromLocation]);

  const handleSelectSolution = (key: string) => {
    if (typeof window !== "undefined") {
      window.location.hash = key;
    }
    setActiveHash(key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeSolution: SolutionContent = getSolutionContent(activeHash);

  return (
    <div className="w-full bg-[#080B11] text-white select-text">
      {/* 1. Dynamic Solutions Hero */}
      <SolutionsHero solution={activeSolution} />
      <WhyGodigitify/>

      {/* 2. Flow Solutions (Dynamic 4 capabilities & pillars for the active solution) */}
      <FlowSolutions solution={activeSolution} />

      {/* 3. 6-Stage Delivery Framework */}
      <DeliverSolutions solutionTitle={activeSolution.title} />

      {/* 4. Client Testimonials */}
      <ReviewSection />

      {/* 5. Cross-Service Exploration Slider */}
      <OtherServices activeServiceId={activeSolution.id} />

      {/* 6. Dynamic Solution-Specific Zendesk FAQ Accordion */}
      <FAQProducts
        serviceId={activeSolution.faqKey}
        serviceTitle={activeSolution.title}
      />

      {/* 7. Dynamic Call to Action */}
      <SolutionsCTA solution={activeSolution} />
    </div>
  );
}
