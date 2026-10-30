import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";

export const metadata: Metadata = {
  title: "Godigitify™ | We Digitify Possibilities. Intelligent Growth",
  description:
    "Godigitify™ combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges. Digitify your enterprise possibilities.",
  alternates: {
    canonical: "https://godigitify.com",
  },
  openGraph: {
    title: "Godigitify™ | We Digitify Possibilities. Intelligent Growth",
    description:
      "Godigitify™ combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges. Digitify your enterprise possibilities.",
    url: "https://godigitify.com",
  },
};

export default function Home() {
  return <HomePageSections />;
}


