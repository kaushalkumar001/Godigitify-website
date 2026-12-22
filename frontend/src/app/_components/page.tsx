import React from "react";
import GodigitifyJourney from "./journey/GodigitifyJourney";
import StatsSection from "./StatsSection";
import PartnersSection from "./PartnersSection";
import SolutionsSection from "./SolutionsSection";
import ReviewSection from "./ReviewSection";
import TechSection from "./TechSection";
import FAQSection from "./FAQSection";
import AboutCards from "../about/_components/AboutCards";
import WhyChoose from "./WhyChoose";
import GlobalPosition from "./GlobalPosition";
import OurWorkSection from "./OurWorkSection";
import OtherResource from "./OtherResource";

export default function HomePageSections() {
  return (
    <div className="flex flex-col w-full bg-black">
      {/* 1. Cinematic scroll journey: From an Idea to a Digital Reality (journey/) */}
      <GodigitifyJourney />

      {/* 2. Scale & Impact Metrics (Black Background Stats) */}
      <StatsSection />

      {/* 3. Ecosystem Partners & Infrastructure */}
      <PartnersSection />

      {/* 4. Full-Spectrum Solutions Stacking Cards */}
      <SolutionsSection />

      <OurWorkSection />

      {/* Why Choose Us Section */}
      <WhyChoose />

      <AboutCards />
      <GlobalPosition />

      {/* 6. Real Stories, Real Results (Review / Achievements Section) */}
      <ReviewSection />
       <OtherResource />

      {/* 7. Tech Stack We Use In Our Software Development */}
      <TechSection />

      {/* 8. Frequently Asked Questions */}
      <FAQSection />
    </div>
  );
}
