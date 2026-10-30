import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Godigitify™ | Join the Engineering Vanguard",
  description:
    "Build next-generation AI platforms, high-throughput microservices, and luxury digital design systems. Explore open positions at Godigitify™.",
  alternates: {
    canonical: "https://godigitify.com/careers",
  },
  openGraph: {
    title: "Careers at Godigitify™ | Join the Engineering Vanguard",
    description:
      "Build next-generation AI platforms, high-throughput microservices, and luxury digital design systems. Explore open positions at Godigitify™.",
    url: "https://godigitify.com/careers",
  },
};

const jsonLdJobPosting = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Senior AI & Full-Stack Engineer",
  "description":
    "Architect and deploy LLM agents, vector retrieval pipelines, and high-scale Next.js applications serving global enterprise clients.",
  "datePosted": "2026-10-15",
  "employmentType": "FULL_TIME",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "Godigitify™",
    "sameAs": "https://godigitify.com"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Remote"
    }
  }
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdJobPosting) }}
      />
      {children}
    </>
  );
}

