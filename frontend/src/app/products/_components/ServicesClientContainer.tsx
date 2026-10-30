"use client";

import React, { useState, useEffect } from "react";
import { getServiceContent, ServiceContent, DEFAULT_SERVICE_KEY } from "./servicesContentData";
import ServicesHero from "./ServicesHero";
import ServicesCatalog from "./ServicesCatalog";
import ProcessSteps from "../../_components/ProcessSteps";
import FeatureMatrix from "../../_components/FeatureMatrix";
import ServicesCTA from "./ServicesCTA";
import ReviewSection from "../../_components/ReviewSection";
import OtherServices from "./OtherServices";
import FAQProducts from "./FAQProducts";
import { WhyGodigitify } from "@/app/solutions/_components";

export default function ServicesClientContainer() {
  const [activeHash, setActiveHash] = useState<string>(DEFAULT_SERVICE_KEY);

  useEffect(() => {
    const updateHashFromLocation = () => {
      if (typeof window === "undefined") return;
      const rawHash = window.location.hash.replace("#", "").toLowerCase();
      const current = rawHash || DEFAULT_SERVICE_KEY;

      setActiveHash((prev) => {
        if (prev !== current) {
          // Smoothly scroll to top when service changes
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 50);
          return current;
        }
        return prev;
      });
    };

    // Check on initial load
    updateHashFromLocation();

    // Fast polling + event listeners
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
  }, []);

  const activeService: ServiceContent = getServiceContent(activeHash);

  return (
    <div className="w-full bg-white text-neutral-900">
      {/* Main Service Components - Dynamically updated via Navbar hash */}
      <ServicesHero service={activeService} />
      <WhyGodigitify />
      <ServicesCatalog service={activeService} />
      <ProcessSteps title={activeService.servicesTitle} steps={activeService.servicesList} />
      <FeatureMatrix title={activeService.title} rows={activeService.whyUsRows} />
      <ReviewSection />
      <OtherServices activeServiceId={activeService.id} />
      <FAQProducts serviceId={activeService.id} serviceTitle={activeService.title} />
      <ServicesCTA service={activeService} />
    </div>
  );
}
