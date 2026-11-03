/**
 * Godigitify Unified Data Client & Storage Engine
 * Bridges website forms (/contact, /get-started, /careers) directly to MongoDB and the Admin Panel.
 */

export interface InquiryRecord {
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

export interface BookingRecord {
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

export interface ProjectRecord {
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

export interface SubscriberRecord {
  id: string;
  email: string;
  source: string;
  isActive: boolean;
  createdAt: string;
}

export interface ApplicationRecord {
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

const STORAGE_KEYS = {
  INQUIRIES: "godigitify_admin_inquiries",
  BOOKINGS: "godigitify_admin_bookings",
  PROJECTS: "godigitify_admin_projects",
  SUBSCRIBERS: "godigitify_admin_subscribers",
  APPLICATIONS: "godigitify_admin_applications",
  JOBS: "godigitify_admin_jobs",
};

// API Base URL (NestJS backend)
const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (typeof window !== "undefined" && (window as any).NEXT_PUBLIC_API_URL
    ? (window as any).NEXT_PUBLIC_API_URL
    : "https://app-godigitify-prod-cin-ehdtg8b3gfakhfbk.centralindia-01.azurewebsites.net/api/v1");

// Helper for broadcasting events across tabs and within the window
function broadcast(eventName: string, data?: any) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(eventName, { detail: data }));
    window.dispatchEvent(new CustomEvent("godigitify_data_changed", { detail: { event: eventName, data } }));
  }
}

// ================= INQUIRIES =================
export function getStoredInquiries(): InquiryRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveInquiry(data: {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  inquiryType?: string;
  inquiryTitle?: string;
  agreeComm?: boolean;
}): Promise<InquiryRecord> {
  const newRecord: InquiryRecord = {
    id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    firstName: data.firstName.trim(),
    lastName: (data.lastName || "").trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone?.trim() || undefined,
    company: data.company?.trim() || undefined,
    message: data.message.trim(),
    inquiryType: data.inquiryType || "General Enquiry",
    inquiryTitle: data.inquiryTitle || undefined,
    agreeComm: data.agreeComm ?? true,
    status: "PENDING",
    notes: "",
    createdAt: new Date().toISOString(),
  };

  // 1. Save to local storage for immediate Admin Panel reflection
  if (typeof window !== "undefined") {
    const current = getStoredInquiries();
    const updated = [newRecord, ...current];
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
    broadcast("godigitify_inquiry_added", newRecord);
  }

  // 2. Dispatch to NestJS MongoDB backend asynchronously if online
  try {
    fetch(`${API_BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecord),
    }).catch(() => {
      // Offline or local dev fallback handled silently
    });
  } catch {}

  return newRecord;
}

export function updateInquiryStatus(
  id: string,
  status: InquiryRecord["status"],
  notes?: string
): InquiryRecord[] {
  const current = getStoredInquiries();
  const updated = current.map((item) =>
    item.id === id
      ? { ...item, status, ...(notes !== undefined && { notes }) }
      : item
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
    broadcast("godigitify_inquiry_updated");
  }
  return updated;
}

export function deleteInquiry(id: string): InquiryRecord[] {
  const current = getStoredInquiries();
  const updated = current.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
    broadcast("godigitify_inquiry_deleted");
  }
  return updated;
}

// ================= BOOKINGS =================
export function getStoredBookings(): BookingRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveBooking(data: {
  fullName: string;
  email: string;
  phone?: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
  notes?: string;
}): Promise<BookingRecord> {
  const newRecord: BookingRecord = {
    id: `bk_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone?.trim() || undefined,
    serviceType: data.serviceType,
    preferredDate: data.preferredDate,
    timeSlot: data.timeSlot,
    notes: data.notes?.trim() || undefined,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const current = getStoredBookings();
    const updated = [newRecord, ...current];
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
    broadcast("godigitify_booking_added", newRecord);
  }

  try {
    fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecord),
    }).catch(() => {});
  } catch {}

  return newRecord;
}

export function updateBookingStatus(
  id: string,
  status: BookingRecord["status"]
): BookingRecord[] {
  const current = getStoredBookings();
  const updated = current.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
    broadcast("godigitify_booking_updated");
  }
  return updated;
}

export function deleteBooking(id: string): BookingRecord[] {
  const current = getStoredBookings();
  const updated = current.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
    broadcast("godigitify_booking_deleted");
  }
  return updated;
}

// ================= PROJECTS / WORKSPACES =================
export function getStoredProjects(): ProjectRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveProject(data: {
  name: string;
  subdomain: string;
  goal: string;
  template: string;
  customDomain?: string;
  ownerEmail?: string;
}): Promise<ProjectRecord> {
  const cleanSub = data.subdomain.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const newRecord: ProjectRecord = {
    id: `proj_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    name: data.name.trim(),
    slug: cleanSub,
    goal: data.goal,
    template: data.template,
    subdomain: cleanSub,
    customDomain: data.customDomain?.trim() || undefined,
    status: "DEPLOYED",
    ownerEmail: data.ownerEmail || undefined,
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const current = getStoredProjects();
    const updated = [newRecord, ...current];
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));
    broadcast("godigitify_project_added", newRecord);
  }

  try {
    fetch(`${API_BASE}/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecord),
    }).catch(() => {});
  } catch {}

  return newRecord;
}

export function toggleProjectStatus(id: string): ProjectRecord[] {
  const current = getStoredProjects();
  const updated = current.map((item) =>
    item.id === id
      ? {
          ...item,
          status: (item.status === "DEPLOYED" ? "BUILDING" : "DEPLOYED") as ProjectRecord["status"],
        }
      : item
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));
    broadcast("godigitify_project_updated");
  }
  return updated;
}

export function deleteProject(id: string): ProjectRecord[] {
  const current = getStoredProjects();
  const updated = current.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));
    broadcast("godigitify_project_deleted");
  }
  return updated;
}

// ================= SUBSCRIBERS =================
export function getStoredSubscribers(): SubscriberRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveSubscriber(email: string, source = "footer"): Promise<SubscriberRecord> {
  const cleanEmail = email.trim().toLowerCase();
  const newRecord: SubscriberRecord = {
    id: `sub_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    email: cleanEmail,
    source,
    isActive: true,
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const current = getStoredSubscribers();
    // Prevent duplicate
    if (!current.some((s) => s.email === cleanEmail)) {
      const updated = [newRecord, ...current];
      localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(updated));
      broadcast("godigitify_subscriber_added", newRecord);
    }
  }

  try {
    fetch(`${API_BASE}/newsletter/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: cleanEmail, source }),
    }).catch(() => {});
  } catch {}

  return newRecord;
}

export function toggleSubscriberStatus(id: string): SubscriberRecord[] {
  const current = getStoredSubscribers();
  const updated = current.map((item) =>
    item.id === id ? { ...item, isActive: !item.isActive } : item
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(updated));
    broadcast("godigitify_subscriber_updated");
  }
  return updated;
}

export function deleteSubscriber(id: string): SubscriberRecord[] {
  const current = getStoredSubscribers();
  const updated = current.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(updated));
    broadcast("godigitify_subscriber_deleted");
  }
  return updated;
}

// ================= CAREER APPLICATIONS =================
export function getStoredApplications(): ApplicationRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveApplication(data: {
  jobTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  experienceYears: string;
  coverLetter: string;
}): Promise<ApplicationRecord> {
  const newRecord: ApplicationRecord = {
    id: `app_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    jobTitle: data.jobTitle,
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone?.trim() || undefined,
    linkedinUrl: data.linkedinUrl.trim(),
    experienceYears: data.experienceYears.trim(),
    coverLetter: data.coverLetter.trim(),
    status: "SUBMITTED",
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const current = getStoredApplications();
    const updated = [newRecord, ...current];
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
    broadcast("godigitify_application_added", newRecord);
  }

  try {
    fetch(`${API_BASE}/careers/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobId: data.jobTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        linkedinUrl: data.linkedinUrl,
        experienceYears: data.experienceYears,
        coverLetter: data.coverLetter,
      }),
    }).catch(() => {});
  } catch {}

  return newRecord;
}

export function updateApplicationStatus(
  id: string,
  status: ApplicationRecord["status"]
): ApplicationRecord[] {
  const current = getStoredApplications();
  const updated = current.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
    broadcast("godigitify_application_updated");
  }
  return updated;
}
