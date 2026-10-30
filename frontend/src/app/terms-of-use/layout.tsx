import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Godigitify™ Legal Terms & Conditions",
  description:
    "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
  alternates: {
    canonical: "https://godigitify.com/terms-of-use",
  },
  openGraph: {
    title: "Terms of Use | Godigitify™ Legal Terms & Conditions",
    description:
      "Official terms of use governing access to Godigitify™ digital products, consulting engagements, and website software services.",
    url: "https://godigitify.com/terms-of-use",
  },
};

export default function TermsOfUseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

