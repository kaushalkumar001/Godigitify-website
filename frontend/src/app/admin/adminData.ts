export interface AdminInquiry {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  inquiryType: string;
  inquiryTitle?: string;
  agreeComm: boolean;
  status: 'PENDING' | 'IN_REVIEW' | 'RESOLVED' | 'ARCHIVED';
  notes?: string;
  createdAt: string;
}

export interface AdminBooking {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
  notes?: string;
  status: 'PENDING' | 'CONFIRMED' | 'RESCHEDULED' | 'CANCELLED' | 'COMPLETED';
  createdAt: string;
}

export interface AdminProject {
  id: string;
  name: string;
  slug: string;
  goal: string;
  template: string;
  subdomain: string;
  customDomain?: string;
  status: 'DRAFT' | 'BUILDING' | 'DEPLOYED' | 'SUSPENDED';
  ownerEmail?: string;
  createdAt: string;
}

export interface AdminSubscriber {
  id: string;
  email: string;
  source: string;
  isActive: boolean;
  createdAt: string;
}

export interface AdminJob {
  id: string;
  title: string;
  categoryName: string;
  location: string;
  type: string;
  experience: string;
  applicationsCount: number;
}

export interface AdminApplication {
  id: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  experienceYears: string;
  coverLetter: string;
  status: 'SUBMITTED' | 'REVIEWING' | 'INTERVIEW' | 'OFFER' | 'REJECTED';
  createdAt: string;
}

export const INITIAL_INQUIRIES: AdminInquiry[] = [
  {
    id: "inq_6721a90f1e4b8a01",
    firstName: "Elena",
    lastName: "Rostova",
    email: "elena.rostova@techcorp.io",
    phone: "+1 (555) 349-2810",
    company: "TechCorp Global",
    message: "Interested in deploying autonomous agentic workflows and multi-agent coordination pipelines across our enterprise ERP.",
    inquiryType: "Publication",
    inquiryTitle: "Autonomous Multi-Agent AI Frameworks (2026 Edition)",
    agreeComm: true,
    status: "PENDING",
    notes: "Requires follow-up by Lead AI Architect. Sent initial calendar invite.",
    createdAt: "2026-10-30T10:15:00.000Z",
  },
  {
    id: "inq_6721a90f1e4b8a02",
    firstName: "Marcus",
    lastName: "Vance",
    email: "m.vance@vanceholdings.co.uk",
    phone: "+44 20 7946 0912",
    company: "Vance Capital",
    message: "Looking for high-scale Next.js commerce redesign and unified multi-currency checkout.",
    inquiryType: "Commercial Advisory",
    inquiryTitle: "Enterprise Commerce Acceleration",
    agreeComm: true,
    status: "IN_REVIEW",
    notes: "Budget > $120k. In discovery phase.",
    createdAt: "2026-10-29T16:42:00.000Z",
  },
  {
    id: "inq_6721a90f1e4b8a03",
    firstName: "Siddharth",
    lastName: "Menon",
    email: "siddharth@finpulse.sg",
    phone: "+65 6789 0123",
    company: "FinPulse Labs",
    message: "Seeking real-time data pipelines with Snowflake, Kafka and executive MIS dashboards.",
    inquiryType: "Data Architecture",
    inquiryTitle: "Real-Time Pipeline Engineering",
    agreeComm: true,
    status: "RESOLVED",
    notes: "Technical proposal delivered and signed off.",
    createdAt: "2026-10-28T09:20:00.000Z",
  },
  {
    id: "inq_6721a90f1e4b8a04",
    firstName: "Chloe",
    lastName: "Dupont",
    email: "chloe@luxemodular.fr",
    phone: "+33 1 42 68 55 00",
    company: "Luxe Modular",
    message: "Requesting full technical whitepaper on AI-driven generative design tokens.",
    inquiryType: "Publication",
    inquiryTitle: "Autonomous Multi-Agent AI Frameworks (2026 Edition)",
    agreeComm: false,
    status: "PENDING",
    notes: "",
    createdAt: "2026-10-27T14:05:00.000Z",
  },
];

export const INITIAL_BOOKINGS: AdminBooking[] = [
  {
    id: "bk_6721b01a2d3e4f01",
    fullName: "Jordan Belfort",
    email: "jordan@investments.com",
    phone: "+1 (555) 345-6789",
    serviceType: "AI Architecture Advisory",
    preferredDate: "2026-11-05T00:00:00.000Z",
    timeSlot: "10:00 AM - 11:00 AM",
    notes: "Migrating legacy ERP to autonomous agent architecture",
    status: "CONFIRMED",
    createdAt: "2026-10-30T08:30:00.000Z",
  },
  {
    id: "bk_6721b01a2d3e4f02",
    fullName: "Amira Patel",
    email: "amira@nexushealth.ai",
    phone: "+1 (555) 678-9012",
    serviceType: "Cloud Modernization & DevOps",
    preferredDate: "2026-11-07T00:00:00.000Z",
    timeSlot: "02:00 PM - 03:00 PM",
    notes: "Kubernetes migration and zero-trust cloud configuration",
    status: "PENDING",
    createdAt: "2026-10-29T11:15:00.000Z",
  },
  {
    id: "bk_6721b01a2d3e4f03",
    fullName: "David Sterling",
    email: "david@sterlingmedia.com",
    phone: "+1 (555) 890-1234",
    serviceType: "Digital Brand Engineering™",
    preferredDate: "2026-11-02T00:00:00.000Z",
    timeSlot: "04:00 PM - 05:00 PM",
    notes: "Complete brand aesthetic overhaul and luxury web presence",
    status: "COMPLETED",
    createdAt: "2026-10-26T15:00:00.000Z",
  },
];

export const INITIAL_PROJECTS: AdminProject[] = [
  {
    id: "proj_6721c02b3e4f5a01",
    name: "Apex Balance & Wellness",
    slug: "apex-wellness",
    goal: "Bookings & Appointments",
    template: "balance-wellness",
    subdomain: "apexwellness",
    customDomain: "apexwellness.com",
    status: "DEPLOYED",
    ownerEmail: "client@godigitify.com",
    createdAt: "2026-10-28T14:00:00.000Z",
  },
  {
    id: "proj_6721c02b3e4f5a02",
    name: "Helixr AI Studio",
    slug: "helixr-studio",
    goal: "SaaS & Tech Platform",
    template: "helixr-saas",
    subdomain: "helixrai",
    customDomain: "",
    status: "BUILDING",
    ownerEmail: "marcus@vanceholdings.co.uk",
    createdAt: "2026-10-29T18:22:00.000Z",
  },
  {
    id: "proj_6721c02b3e4f5a03",
    name: "Aura Creative Works",
    slug: "aura-creative",
    goal: "Portfolio & Visual Showcase",
    template: "aura-portfolio",
    subdomain: "auraworks",
    customDomain: "auraworks.design",
    status: "DEPLOYED",
    ownerEmail: "chloe@luxemodular.fr",
    createdAt: "2026-10-25T11:10:00.000Z",
  },
];

export const INITIAL_SUBSCRIBERS: AdminSubscriber[] = [
  {
    id: "sub_6721d03c4f5a6b01",
    email: "chief.tech@bloomberg.com",
    source: "footer",
    isActive: true,
    createdAt: "2026-10-30T09:40:00.000Z",
  },
  {
    id: "sub_6721d03c4f5a6b02",
    email: "innovations@sequoia.com",
    source: "insights_hero",
    isActive: true,
    createdAt: "2026-10-29T12:10:00.000Z",
  },
  {
    id: "sub_6721d03c4f5a6b03",
    email: "alexander@fintechweekly.io",
    source: "footer",
    isActive: true,
    createdAt: "2026-10-28T15:30:00.000Z",
  },
  {
    id: "sub_6721d03c4f5a6b04",
    email: "vp.engineering@stripe.com",
    source: "contact_page",
    isActive: true,
    createdAt: "2026-10-26T17:45:00.000Z",
  },
];

export const INITIAL_JOBS: AdminJob[] = [
  {
    id: "sr-ai-engineer",
    title: "Senior AI & Full-Stack Engineer",
    categoryName: "Software Engineering / AI",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "5+ Years",
    applicationsCount: 8,
  },
  {
    id: "lead-devops-cloud",
    title: "Lead Cloud DevOps & Infrastructure Architect",
    categoryName: "DevOps & Cloud",
    location: "Remote",
    type: "Full-Time",
    experience: "6+ Years",
    applicationsCount: 5,
  },
  {
    id: "principal-uiux-designer",
    title: "Principal UI/UX & Design Systems Lead",
    categoryName: "UI/UX & Experience Design",
    location: "Hybrid / On-site",
    type: "Full-Time",
    experience: "4+ Years",
    applicationsCount: 12,
  },
];

export const INITIAL_APPLICATIONS: AdminApplication[] = [
  {
    id: "app_6721e04d5a6b7c01",
    jobTitle: "Senior AI & Full-Stack Engineer",
    fullName: "Nathaniel Cole",
    email: "nate.cole@vectorlabs.ai",
    phone: "+1 (555) 902-3456",
    linkedinUrl: "https://linkedin.com/in/natecole-ai",
    experienceYears: "6 Years",
    coverLetter: "Specialized in LangChain multi-agent patterns and Next.js React 19 performance. Excited to scale Godigitify's enterprise AI pipeline.",
    status: "INTERVIEW",
    createdAt: "2026-10-29T14:30:00.000Z",
  },
  {
    id: "app_6721e04d5a6b7c02",
    jobTitle: "Principal UI/UX & Design Systems Lead",
    fullName: "Maya Lin",
    email: "maya@designcraft.studio",
    phone: "+1 (555) 789-2345",
    linkedinUrl: "https://linkedin.com/in/mayalin-ux",
    experienceYears: "5 Years",
    coverLetter: "Experienced leading typography-driven design systems in Figma and integrating Tailwind tokens with sub-millisecond motion curves.",
    status: "REVIEWING",
    createdAt: "2026-10-28T16:15:00.000Z",
  },
];

