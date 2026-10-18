import React from "react";
import {
  SolutionsHero,
  SolutionsShowcase,
  FlowSolutions,
  SolutionsCTA,
} from "./_components";
import SolutionsSection from "../_components/SolutionsSection";
import ReviewSection from "../_components/ReviewSection";
import DeliverSolutions from "./_components/DeliverSolutions";
import OtherServices from "../products/_components/OtherServices";

export const metadata = {
  title: "Solutions | Godigitify",
  description:
    "We deliver website, SEO, and analytics solutions that work together to drive growth across every part of your business.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-[#080B11] text-white min-h-screen">
      <SolutionsHero />
           <FlowSolutions />
           <DeliverSolutions/>
      <ReviewSection />
      <OtherServices/>
      <SolutionsCTA />
    </div>
  );
}
