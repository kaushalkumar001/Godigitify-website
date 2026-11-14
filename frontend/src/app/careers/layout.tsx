import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Engineering Careers & AI Jobs | Godigitify™",
  description:
    "Explore software engineering careers and AI jobs at Godigitify™. Join our elite engineering vanguard building autonomous agentic platforms and modern systems.",
  keywords: [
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
    title: "Software Engineering Careers & AI Jobs | Godigitify™",
    description:
      "Explore software engineering careers and AI jobs at Godigitify™. Join our elite engineering vanguard building autonomous agentic platforms and modern systems.",
    url: "https://godigitify.com/careers",
    type: "website",
    images: [
      {
        url: "/logo/GodigitifyColoredLogo.png",
        width: 1200,
        height: 630,
        alt: "Godigitify™ — Software Engineering Careers & AI Jobs.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineering Careers & AI Jobs | Godigitify™",
    description:
      "Explore software engineering careers and AI jobs at Godigitify™. Join our elite engineering vanguard building autonomous agentic platforms and modern systems.",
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
      "name": "Software Engineering Careers & AI Jobs | Godigitify™",
      "description":
        "Explore software engineering careers and AI jobs at Godigitify™. Join our elite engineering vanguard building autonomous agentic platforms and modern systems."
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
      <div className="sr-only">
        <h1>Build What&apos;s Next. Shape the Future of Digital Intelligence.</h1>
        <h2>Join an elite team of engineers, designers, and AI architects tackling high-impact problems.</h2>
      </div>
      {children}
    </>
  );
}

