import type { Metadata } from "next";
import TermsOfUsePage from "../terms-of-use/page";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://godigitify.com/terms-of-use",
  },
};

export default function TermsPage() {
  return <TermsOfUsePage />;
}
