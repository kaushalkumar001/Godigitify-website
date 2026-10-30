import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security, Trust & Compliance Centre | Godigitify™",
  description:
    "Learn how Godigitify™ enforces enterprise-grade security: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR compliance.",
  alternates: {
    canonical: "https://godigitify.com/security-trust-centre",
  },
  openGraph: {
    title: "Security, Trust & Compliance Centre | Godigitify™",
    description:
      "Learn how Godigitify™ enforces enterprise-grade security: SOC2 readiness, end-to-end data encryption, zero-trust cloud topologies, and GDPR compliance.",
    url: "https://godigitify.com/security-trust-centre",
  },
};

export default function SecurityTrustCentreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

