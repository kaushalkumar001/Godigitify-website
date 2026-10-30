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

export const INITIAL_INQUIRIES: AdminInquiry[] = [];

export const INITIAL_BOOKINGS: AdminBooking[] = [];

export const INITIAL_PROJECTS: AdminProject[] = [];

export const INITIAL_SUBSCRIBERS: AdminSubscriber[] = [];

export const INITIAL_JOBS: AdminJob[] = [
  {
    id: "sr-ai-engineer",
    title: "Senior AI & Full-Stack Engineer",
    categoryName: "Software Engineering / AI",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "5+ Years",
    applicationsCount: 0,
  },
  {
    id: "lead-devops-cloud",
    title: "Lead Cloud DevOps & Infrastructure Architect",
    categoryName: "DevOps & Cloud",
    location: "Remote",
    type: "Full-Time",
    experience: "6+ Years",
    applicationsCount: 0,
  },
  {
    id: "principal-uiux-designer",
    title: "Principal UI/UX & Design Systems Lead",
    categoryName: "UI/UX & Experience Design",
    location: "Hybrid / On-site",
    type: "Full-Time",
    experience: "4+ Years",
    applicationsCount: 0,
  },
];

export const INITIAL_APPLICATIONS: AdminApplication[] = [];

