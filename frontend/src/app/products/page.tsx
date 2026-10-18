import React from "react";
import type { Metadata } from "next";
import ServicesClientContainer from "./_components/ServicesClientContainer";

export const metadata: Metadata = {
  title: "Services & Technology | Godigitify",
  description:
    "Explore Godigitify services: AI & Intelligent Automation, Custom Software, Product & SaaS Engineering, Web & Digital Experiences, Mobile Apps, Cloud & Cybersecurity.",
};

export default function ServicesPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <ServicesClientContainer />
    </main>
  );
}
