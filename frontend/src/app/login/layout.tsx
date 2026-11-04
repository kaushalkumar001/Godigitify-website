import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In to Godigitify | Client & Partner Portal",
  description:
    "Sign in to access your digital workspace, websites, analytics dashboards, and custom software projects.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

