import React from "react";
import type { Metadata } from "next";
import HomePageSections from "./_components/page";

export const metadata: Metadata = {
  title: "Godigitify™ | We Digitify Possibilities. Intelligent Growth",
  description:
    "Godigitify™ combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges. Digitify your enterprise possibilities.",
  keywords: [
    "technology services and consulting company",
    "AI digital solutions",
    "enterprise software development",
    "autonomous AI workflows",
    "digital transformation",
    "godigitify",
    "we digitify possibilities",
    "digital solutions for complex business challenges",
  ],
  alternates: {
    canonical: "https://godigitify.com",
  },
  openGraph: {
    title: "Godigitify™ | We Digitify Possibilities. Intelligent Growth",
    description:
      "Godigitify™ combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges. Digitify your enterprise possibilities.",
    url: "https://godigitify.com",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — We Digitify Possibilities. Ideas Into Intelligent Growth.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godigitify™ | We Digitify Possibilities. Intelligent Growth",
    description:
      "Godigitify™ combines AI, innovation, and engineering to deliver smart digital solutions for complex business challenges.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

export default function Home() {
  return <HomePageSections />;
}


