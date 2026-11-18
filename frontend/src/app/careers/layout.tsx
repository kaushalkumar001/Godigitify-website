import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Godigitify™ | AI & Tech Jobs in Chandigarh, Mohali",
  description:
    "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
  keywords: [
    "software engineering jobs in chandigarh",
    "software engineering jobs in mohali",
    "AI developer jobs in chandigarh",
    "AI developer jobs in mohali",
    "IT jobs in chandigarh",
    "IT jobs in mohali",
    "Next.js developer jobs chandigarh",
    "full stack developer jobs mohali",
    "software engineering and AI innovation careers",
    "software engineering careers AI",
    "tech jobs remote",
    "senior AI engineer jobs",
    "cloud devops openings",
  ],
  alternates: {
    canonical: "https://godigitify.com/careers",
  },
  openGraph: {
    title: "Careers at Godigitify™ | AI & Tech Jobs in Chandigarh, Mohali",
    description:
      "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
    url: "https://godigitify.com/careers",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Careers at Godigitify™ — Software & AI Jobs in Chandigarh & Mohali.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Godigitify™ | AI & Tech Jobs in Chandigarh, Mohali",
    description:
      "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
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
      "name": "Careers at Godigitify™ | AI & Tech Jobs in Chandigarh, Mohali",
      "description":
        "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps."
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://godigitify.com/careers#breadcrumbs",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://godigitify.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Careers",
          "item": "https://godigitify.com/careers"
        }
      ]
    },
    {
      "@type": "JobPosting",
      "@id": "https://godigitify.com/careers#sr-ai-engineer",
      "title": "Senior AI & Full-Stack Engineer",
      "description":
        "Architect and deploy LLM agents, vector retrieval pipelines, and high-scale Next.js applications serving global enterprise clients.",
      "datePosted": "2026-10-15",
      "validThrough": "2027-12-31T23:59:59Z",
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
          "addressLocality": "Chandigarh / Mohali",
          "addressRegion": "Punjab",
          "addressCountry": "IN"
        }
      },
      "jobLocationType": "TELECOMMUTE",
      "applicantLocationRequirements": {
        "@type": "Country",
        "name": "India"
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": {
          "@type": "QuantitativeValue",
          "minValue": 1500000,
          "maxValue": 3500000,
          "unitText": "YEAR"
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
      "validThrough": "2027-12-31T23:59:59Z",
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
          "addressLocality": "Chandigarh / Mohali",
          "addressRegion": "Punjab",
          "addressCountry": "IN"
        }
      },
      "jobLocationType": "TELECOMMUTE",
      "applicantLocationRequirements": {
        "@type": "Country",
        "name": "India"
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": {
          "@type": "QuantitativeValue",
          "minValue": 1400000,
          "maxValue": 3000000,
          "unitText": "YEAR"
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
      "validThrough": "2027-12-31T23:59:59Z",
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
          "addressLocality": "Chandigarh / Mohali",
          "addressRegion": "Punjab",
          "addressCountry": "IN"
        }
      },
      "jobLocationType": "TELECOMMUTE",
      "applicantLocationRequirements": {
        "@type": "Country",
        "name": "India"
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": {
          "@type": "QuantitativeValue",
          "minValue": 1200000,
          "maxValue": 2600000,
          "unitText": "YEAR"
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

