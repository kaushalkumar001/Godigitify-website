import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Notice & Privacy Controls | Godigitify™",
  description:
    "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
  alternates: {
    canonical: "https://godigitify.com/cookie-notice",
  },
  openGraph: {
    title: "Cookie Notice & Privacy Controls | Godigitify™",
    description:
      "Details regarding our essential, functional, and performance cookie usage with granular consent management controls.",
    url: "https://godigitify.com/cookie-notice",
  },
};

export default function CookieNoticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

