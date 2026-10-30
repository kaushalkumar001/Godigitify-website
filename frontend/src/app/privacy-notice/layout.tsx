import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice | Godigitify™ Global Data Policy",
  description:
    "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
  alternates: {
    canonical: "https://godigitify.com/privacy-notice",
  },
  openGraph: {
    title: "Privacy Notice | Godigitify™ Global Data Policy",
    description:
      "Comprehensive privacy notice detailing how Godigitify™ collects, safeguards, and processes personal and enterprise telemetry data.",
    url: "https://godigitify.com/privacy-notice",
  },
};

export default function PrivacyNoticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

