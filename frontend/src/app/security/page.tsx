import type { Metadata } from "next";
import SecurityTrustCentrePage from "../security-trust-centre/page";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://godigitify.com/security-trust-centre",
  },
};

export default function SecurityPage() {
  return <SecurityTrustCentrePage />;
}
