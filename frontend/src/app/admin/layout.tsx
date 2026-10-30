import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Godigitify™ Console | Enterprise Administration & Operations",
  description:
    "Internal administration dashboard for Godigitify: CRM lead pipeline, bookings, project workspaces, newsletter subscribers, and MongoDB infrastructure.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans">{children}</div>;
}
