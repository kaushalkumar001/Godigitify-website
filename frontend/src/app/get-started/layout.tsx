import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Launch Your Workspace in Minutes | Godigitify™ Studio",
  description:
    "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps.",
  alternates: {
    canonical: "https://godigitify.com/get-started",
  },
  openGraph: {
    title: "Launch Your Workspace in Minutes | Godigitify™ Studio",
    description:
      "Configure your digital workspace, select tailored design tokens, and launch your high-conversion site engine in 3 intuitive steps.",
    url: "https://godigitify.com/get-started",
  },
};

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

