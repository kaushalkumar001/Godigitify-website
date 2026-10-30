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
  return (
    <div className="min-h-screen bg-[#F4F6F9] text-neutral-900 font-sans antialiased selection:bg-[#47216B] selection:text-white">
      {children}
    </div>
  );
}

