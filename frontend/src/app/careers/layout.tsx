import type { Metadata } from "next";
import {
  GEO_META_TAGS,
  LOGO_URL,
  ORG_ID,
  PRIMARY_ADDRESS,
  SITE_URL,
  WEBSITE_ID,
  buildLanguageAlternates,
} from "../../lib/seo-geo";
import { CAREERS_GEO_KEYWORDS } from "../../lib/seo-keywords-chandigarh";

const TRICITY_JOB_LOCATIONS = [
  {
    "@type": "Place",
    "address": PRIMARY_ADDRESS,
  },
  {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chandigarh",
      "addressRegion": "Chandigarh",
      "addressCountry": "IN",
    },
  },
  {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mohali",
      "addressRegion": "Punjab",
      "addressCountry": "IN",
    },
  },
];

const HIRING_ORG = {
  "@type": "Organization",
  "@id": ORG_ID,
  "name": "Godigitify™",
  "sameAs": SITE_URL,
  "logo": LOGO_URL,
};

export const metadata: Metadata = {
  title: "Careers at Godigitify™ | Software & AI Engineering",
  description:
    "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
  keywords: [
    "software engineering and AI careers",
    ...CAREERS_GEO_KEYWORDS,
    "tech jobs remote",
    "senior AI engineer jobs",
    "cloud devops openings",
  ],
  alternates: buildLanguageAlternates("/careers"),
  other: GEO_META_TAGS,
  openGraph: {
    title: "Careers at Godigitify™ | Software & AI Engineering",
    description:
      "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
    url: `${SITE_URL}/careers`,
    locale: "en_IN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Careers at Godigitify™ | Software & AI Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Godigitify™ | Software & AI Engineering",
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
      "name": "Careers at Godigitify™ | Software & AI Engineering",
      "description":
        "Explore software engineering, full stack, and AI careers at Godigitify™ in Chandigarh, Mohali & remote. Build autonomous AI platforms and modern web apps.",
      "keywords": "software engineering and AI careers, software engineering jobs in chandigarh, AI developer jobs in mohali",
      "isPartOf": { "@id": WEBSITE_ID },
      "inLanguage": "en-IN"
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
      "hiringOrganization": HIRING_ORG,
      "jobLocation": TRICITY_JOB_LOCATIONS,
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
      "hiringOrganization": HIRING_ORG,
      "jobLocation": TRICITY_JOB_LOCATIONS,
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
      "hiringOrganization": HIRING_ORG,
      "jobLocation": TRICITY_JOB_LOCATIONS,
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

