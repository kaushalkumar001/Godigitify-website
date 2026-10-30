import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
  description:
    "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
  alternates: {
    canonical: "https://godigitify.com/contact",
  },
  openGraph: {
    title: "Get In Touch | Schedule Architecture Advisory | Godigitify™",
    description:
      "Connect with Godigitify's principal architects to discuss technical implementations, custom software roadmaps, and autonomous AI system integration.",
    url: "https://godigitify.com/contact",
  },
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Godigitify™ Contact & Advisory",
  "url": "https://godigitify.com/contact",
  "mainEntity": {
    "@type": "Corporation",
    "name": "Godigitify™",
    "telephone": "+1-800-GODIGIT",
    "email": "hello@godigitify.com"
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      {children}
    </>
  );
}

