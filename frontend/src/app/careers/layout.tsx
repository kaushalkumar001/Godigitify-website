import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Godigitify™ | Software Engineering & AI Innovation",
  description:
    "Join the engineering vanguard at Godigitify™. Explore global career opportunities in autonomous AI platforms, distributed systems, and modern digital design.",
  keywords: [
    "software engineering and AI innovation careers",
    "software engineering careers AI",
    "tech jobs remote",
    "senior AI engineer jobs",
    "cloud devops openings",
    "UI UX designer jobs",
    "senior AI engineer jobs remote",
    "cloud devops architect careers",
    "principal UI UX designer job openings",
    "engineering vanguard Godigitify",
  ],
  alternates: {
    canonical: "https://godigitify.com/careers",
  },
  openGraph: {
    title: "Careers at Godigitify™ | Software Engineering & AI Innovation",
    description:
      "Join the engineering vanguard at Godigitify™. Explore global career opportunities in autonomous AI platforms, distributed systems, and modern digital design.",
    url: "https://godigitify.com/careers",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Careers at Godigitify™ — Software Engineering & AI Innovation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Godigitify™ | Software Engineering & AI Innovation",
    description:
      "Join the engineering vanguard at Godigitify™. Explore global career opportunities in autonomous AI platforms, distributed systems, and modern digital design.",
    images: ["/logo/GodigitifyColoredLogo.png"],
  },
};

const jsonLdCareers = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://godigitify.com/careers#webpage",
      "url": "https://godigitify.com/careers",
      "name": "Careers at Godigitify™ | Software Engineering & AI Innovation",
      "description":
        "Join the engineering vanguard at Godigitify™. Explore global career opportunities in autonomous AI platforms, distributed systems, and modern digital design."
    },
    {
      "@type": "JobPosting",
      "@id": "https://godigitify.com/careers#sr-ai-engineer",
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
    },
    {
      "@type": "JobPosting",
      "@id": "https://godigitify.com/careers#lead-devops-cloud",
      "title": "Lead Cloud DevOps & Infrastructure Architect",
      "description":
        "Lead multi-cloud infrastructure strategy across AWS/GCP, Kubernetes clusters, and automated Terraform workflows.",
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
    },
    {
      "@type": "JobPosting",
      "@id": "https://godigitify.com/careers#principal-ui-ux",
      "title": "Principal UI/UX & Design Systems Architect",
      "description":
        "Craft world-class digital aesthetics, interaction frameworks, and component design tokens for enterprise applications.",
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
    }
  ]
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCareers) }}
      />
      {children}
    </>
  );
}

