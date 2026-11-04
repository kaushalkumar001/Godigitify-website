import type { Metadata } from "next";
import PrivacyNoticePage from "../privacy-notice/page";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://godigitify.com/privacy-notice",
  },
};

export default function PrivacyPage() {
  return <PrivacyNoticePage />;
}
