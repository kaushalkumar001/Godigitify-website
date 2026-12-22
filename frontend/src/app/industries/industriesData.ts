import type { ComponentType } from "react";
import {
  HeartPulse,
  CircleDollarSign,
  ShoppingBag,
  Truck,
  GraduationCap,
  HardHat,
  Building2,
  Utensils,
} from "lucide-react";

/** Shared by the Industry mega-menu (Navbar) and the /industries page. */
export interface Industry {
  slug: string;
  name: string;
  short: string;
  icon: ComponentType<{ className?: string }>;
  challenge: string;
  builds: string[];
  outcome: string;
  services: { label: string; href: string }[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare & Life Sciences",
    short: "Healthcare",
    icon: HeartPulse,
    challenge: "Connect patients, clinicians and data — without compromising privacy.",
    builds: ["Patient portals & telehealth", "Clinical workflow automation", "Secure health-data platforms"],
    outcome: "Faster care, less admin",
    services: [
      { label: "Mobile App Development", href: "/products#mobile-apps" },
      { label: "Cybersecurity & Digital Trust", href: "/products#cybersecurity" },
    ],
  },
  {
    slug: "fintech",
    name: "Banking, Financial Services & Fintech",
    short: "Fintech & BFSI",
    icon: CircleDollarSign,
    challenge: "Ship trusted digital products under strict compliance and security demands.",
    builds: ["Digital banking & payment apps", "AI fraud & risk analytics", "KYC & onboarding automation"],
    outcome: "Compliance-ready from day one",
    services: [
      { label: "AI & Agentic Solutions", href: "/products#ai-agentic-solutions" },
      { label: "Data Engineering & Analytics", href: "/products#data-analytics" },
    ],
  },
  {
    slug: "retail",
    name: "Retail & E-commerce",
    short: "Retail & E-commerce",
    icon: ShoppingBag,
    challenge: "Turn every channel into one seamless buying experience.",
    builds: ["Headless commerce storefronts", "Personalisation & recommendations", "Inventory & order integrations"],
    outcome: "Higher conversion, fewer stock-outs",
    services: [
      { label: "Web & Digital Experience", href: "/products#web-digital" },
      { label: "Enterprise Integrations", href: "/products#enterprise-integrations" },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    short: "Logistics",
    icon: Truck,
    challenge: "Real-time visibility from warehouse to doorstep.",
    builds: ["Fleet & route optimisation", "Shipment tracking apps", "ERP & WMS integrations"],
    outcome: "On time, every time",
    services: [
      { label: "Intelligent Process Automation", href: "/products#intelligent-process-automation" },
      { label: "Custom Software Engineering", href: "/products#custom-software" },
    ],
  },
  {
    slug: "education",
    name: "Education & EdTech",
    short: "Education",
    icon: GraduationCap,
    challenge: "Learning platforms that scale and keep learners engaged.",
    builds: ["Learning management systems", "AI tutors & assessments", "Student & admin portals"],
    outcome: "Engaged learners, lighter operations",
    services: [
      { label: "SaaS & Product Engineering", href: "/products#product-saas" },
      { label: "UI/UX & Experience Design", href: "/products#ui-ux-design" },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Industrial",
    short: "Manufacturing",
    icon: HardHat,
    challenge: "Bring the factory floor online — and predict problems before they happen.",
    builds: ["IoT & machine dashboards", "Predictive-maintenance AI", "Production planning systems"],
    outcome: "Less downtime, more output",
    services: [
      { label: "Data Engineering & Analytics", href: "/products#data-analytics" },
      { label: "Cloud & Application Modernization", href: "/products#cloud-modernization" },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate & PropTech",
    short: "Real Estate",
    icon: Building2,
    challenge: "Digital journeys for buyers, tenants and property teams.",
    builds: ["Property portals & listings", "CRM & lead automation", "Tenant & facility apps"],
    outcome: "Faster deals, happier tenants",
    services: [
      { label: "Web & Digital Experience", href: "/products#web-digital" },
      { label: "Intelligent Process Automation", href: "/products#intelligent-process-automation" },
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality & Travel",
    short: "Hospitality & Travel",
    icon: Utensils,
    challenge: "Booking, guest and operations experiences that feel effortless.",
    builds: ["Booking & reservation engines", "Guest mobile apps", "Revenue & operations analytics"],
    outcome: "Smoother stays, repeat guests",
    services: [
      { label: "Mobile App Development", href: "/products#mobile-apps" },
      { label: "Data Engineering & Analytics", href: "/products#data-analytics" },
    ],
  },
];
