import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GlobalLayout from "./_components/GlobalLayout";

import { Anton } from "next/font/google";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const clarkson = localFont({
  src: [
    {
      path: "../../public/fonts/clarkson-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/clarkson-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/clarkson-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-clarkson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Godigitify™ — A website makes it real",
  description:
    "The modern design & commerce ecosystem for visionary entrepreneurs, creators, and brands. Build iconic websites with intuitive AI tools, seamless bookings, and global online stores.",
  keywords: [
    "Godigitify",
    "website builder",
    "ecommerce platform",
    "online store",
    "designer templates",
    "booking system",
    "AI website generator",
  ],
  icons: {
    icon: "/images/godigitify-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${clarkson.variable} ${anton.variable} ${clarkson.className} dark bg-black text-white`}>
      <body className={`${clarkson.className} min-h-screen flex flex-col bg-black text-neutral-100 antialiased`}>
        <GlobalLayout>{children}</GlobalLayout>
      </body>
    </html>
  );
}
