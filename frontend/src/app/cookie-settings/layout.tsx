import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Settings & Consent Preferences | Godigitify™",
  description:
    "Granular privacy controls to customize essential, functional, and performance cookie preferences on Godigitify™.",
  alternates: {
    canonical: "https://godigitify.com/cookie-settings",
  },
  openGraph: {
    title: "Cookie Settings & Consent Preferences | Godigitify™",
    description:
      "Granular privacy controls to customize essential, functional, and performance cookie preferences on Godigitify™.",
    url: "https://godigitify.com/cookie-settings",
  },
};

export default function CookieSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

