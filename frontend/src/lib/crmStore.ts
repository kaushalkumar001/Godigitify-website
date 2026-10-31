/**
 * GoDigitify™ Enterprise CRM Storage & Business Logic Engine
 * Implements the complete specification from docs/CRM_STRUCTURE_SPECIFICATION.md
 */

export enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  INTERESTED = 'interested',
  COUNSELING_SCHEDULED = 'counseling_scheduled', // Technical Discovery Call
  FOLLOWUP_REQUIRED = 'followup_required',
  ADMISSION_IN_PROGRESS = 'admission_in_progress', // SOW / Proposal Drafting
  CONVERTED = 'converted',
  LOST = 'lost',
}

export enum PipelineStage {
  NEW_INQUIRY = 'new_inquiry',
  CONTACTED = 'contacted',
  COUNSELING = 'counseling', // Technical Architecture Review
  APPLICATION_STARTED = 'application_started', // Scoping & Estimation
  APPLICATION_SUBMITTED = 'application_submitted', // Proposal Delivered
  ADMISSION_CONFIRMED = 'admission_confirmed', // Verbal Contract Acceptance
  ENROLLED = 'enrolled', // Contract Executed / Retainer Active
  LOST = 'lost',
}

export enum DealStage {
  ON_HOLD = 'on_hold',                         // 20% Probability, Pipeline Category
  FOLLOW_UP_REQUIRED = 'follow_up_required',   // 50% Probability, Pipeline Category
  WON = 'won',                                 // 100% Probability, Closed Category
  LOST = 'lost',                               // 0% Probability, Omitted Category
  DISQUALIFIED = 'disqualified',               // 0% Probability, Omitted Category
}

export const DEAL_STAGE_PROBABILITIES: Record<DealStage, number> = {
  [DealStage.ON_HOLD]: 20,
  [DealStage.FOLLOW_UP_REQUIRED]: 50,
  [DealStage.WON]: 100,
  [DealStage.LOST]: 0,
  [DealStage.DISQUALIFIED]: 0,
};

export interface CrmLead {
  id: string;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  program: string; // Service Offering: e.g. "AI Agent Engineering", "Full-Stack Next.js", "Cloud Modernization"
  experience: string; // Budget / Timeline indicator
  source: string; // Website, LinkedIn Ads, Partner Referral, Google
  type: string;
  campaign?: string;
  city?: string;
  company?: string;
  status: LeadStatus;
  pipelineStage: PipelineStage;
  assignedCounselor: {
    name: string;
    email: string;
  };
  priority: 'low' | 'medium' | 'high' | 'urgent';
  score: number; // 0 to 100 lead quality rating
  notes: Array<{
    id: string;
    text: string;
    author: string;
    createdAt: string;
  }>;
  callLogs: Array<{
    id: string;
    outcome: string; // Connected, Busy, Callback Requested, Wrong Number
    notes: string;
    durationMinutes: number;
    performedBy: string;
    createdAt: string;
  }>;
  lastContactedAt?: string;
  nextFollowupAt?: string;
  totalFee: number; // Estimated Deal Value
  feesPaid: number; // Deposit / Milestone Paid
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  tags: string[];
  hasDeal: boolean;
  dealId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CrmDeal {
  id: string;
  dealName: string;
  accountName: string; // Company / Organization
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  amount: number; // Value in INR / USD
  stage: DealStage;
  probability: number; // Automatically derived from stage
  expectedRevenue: number; // amount * (probability / 100)
  closingDate: string;
  dealType: 'New Business' | 'Existing Customer' | 'Partner Project';
  leadSource: string;
  dealOwner: string; // Sales Exec / Solutions Architect
  campaignSource?: string;
  nextStep?: string;
  description?: string;
  lostReason?: string;
  disqualificationReason?: string;
  nextFollowupDate?: string;
  leadId?: string; // Relation to CrmLead
  contactId?: string;
  isEnrolled: boolean; // Contract Finalized
  stageHistory: Array<{
    fromStage: string;
    toStage: string;
    changedAt: string;
    changedBy: string;
  }>;
  notes: Array<{
    id: string;
    text: string;
    author: string;
    createdAt: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export enum TaskType {
  CALL = 'call',
  FOLLOW_UP = 'follow_up',
  COUNSELING = 'counseling', // Technical Discovery
  DOCUMENTATION = 'documentation', // SOW / Contract
  FEE_REMINDER = 'fee_reminder', // Invoice Milestone
  GENERAL = 'general',
  MEETING = 'meeting',
}

export enum TaskStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  DEFERRED = 'deferred',
}

export interface CrmTask {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string; // YYYY-MM-DD
  dueTime: string;
  status: TaskStatus;
  assignedTo: string;
  relatedRecordType: 'Lead' | 'Deal' | 'Contact' | 'Account' | 'General';
  relatedRecordId: string;
  relatedRecordName: string;
  completedAt?: string;
  isCompleted: boolean;
  createdBy: string;
  createdAt: string;
}

export interface CrmAccount {
  id: string;
  name: string;
  industry: string;
  website?: string;
  tier: 'Enterprise' | 'Growth' | 'Mid-Market' | 'Startup';
  annualRevenue?: string;
  primaryContactName: string;
  primaryContactEmail: string;
  phone?: string;
  city: string;
  country: string;
  totalDealsValue: number;
  activeProjectsCount: number;
  assignedOwner: string;
  createdAt: string;
}

export interface CrmCampaign {
  id: string;
  name: string;
  type: 'Webinar' | 'Digital Ads' | 'Email Campaign' | 'B2B Outreach' | 'Partnership' | 'Other';
  status: 'Planning' | 'Scheduled' | 'Active' | 'Completed' | 'Cancelled';
  startDate: string;
  endDate: string;
  budgetedCost: number;
  actualCost: number;
  expectedRevenue: number;
  leadsGenerated: number;
  conversionsCount: number;
  roi: number; // ((Revenue - Cost) / Cost) * 100
  targetAudience: string;
  description: string;
  ownerName: string;
  createdAt: string;
}

export interface CrmTarget {
  id: string;
  owner: string;
  periodType: 'monthly' | 'quarterly' | 'yearly';
  periodKey: string; // '2026-10', '2026-Q4'
  targetAmount: number;
  currency: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export interface CrmDocument {
  id: string;
  title: string;
  originalFileName: string;
  fileType: string;
  fileSizeBytes: number;
  category: 'Proposal' | 'Contract' | 'Partnership' | 'Brochure' | 'Presentation' | 'Invoice' | 'Other';
  relatedTo: {
    module: 'General' | 'Deal' | 'Lead' | 'Account' | 'Contact';
    recordId: string;
    recordTitle: string;
  };
  description?: string;
  uploadedBy: string;
  downloadUrl?: string;
  createdAt: string;
}

export interface CrmActivity {
  id: string;
  type: 'Call' | 'Meeting' | 'Note' | 'Email' | 'Status Change' | 'Stage Advance';
  title: string;
  details: string;
  outcome?: string;
  performedBy: string;
  leadId?: string;
  leadName?: string;
  relatedRecordType?: 'Lead' | 'Deal' | 'Contact' | 'Account';
  relatedRecordName?: string;
  createdAt: string;
}

export interface CrmTeamspace {
  id: string;
  name: string;
  slug: string;
  code: string;
  department: string;
  color: string;
  description: string;
  ownerName: string;
  ownerEmail: string;
  members: string[];
  modules: string[];
  isActive: boolean;
  isDefault: boolean;
  createdAt: string;
}

// Storage Keys
const CRM_KEYS = {
  LEADS: 'godigitify_crm_leads',
  DEALS: 'godigitify_crm_deals',
  TASKS: 'godigitify_crm_tasks',
  ACCOUNTS: 'godigitify_crm_accounts',
  CAMPAIGNS: 'godigitify_crm_campaigns',
  TARGETS: 'godigitify_crm_targets',
  DOCUMENTS: 'godigitify_crm_documents',
  ACTIVITIES: 'godigitify_crm_activities',
  TEAMSPACES: 'godigitify_crm_teamspaces',
};

// Dispatch change event across tabs & windows
function notifyCrmChange(module: string, data?: any) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('godigitify_crm_updated', { detail: { module, data } }));
    window.dispatchEvent(new CustomEvent(`godigitify_crm_${module}_updated`, { detail: data }));
  }
}

// Helper: safe read
function getStored<T>(key: string, defaultVal: T[]): T[] {
  if (typeof window === 'undefined') return defaultVal;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
}

// Helper: safe write
function setStored<T>(key: string, data: T[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

// ======================= LEADS ENGINE =======================

export function getCrmLeads(): CrmLead[] {
  return getStored<CrmLead>(CRM_KEYS.LEADS, []);
}

export function saveCrmLead(data: Partial<CrmLead>): CrmLead {
  const current = getCrmLeads();
  const id = data.id || `lead_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
  
  const record: CrmLead = {
    id,
    name: data.name || 'Anonymous Prospect',
    email: (data.email || '').trim().toLowerCase(),
    countryCode: data.countryCode || '+91',
    phone: data.phone || '',
    program: data.program || 'AI & Agentic Engineering',
    experience: data.experience || 'Enterprise (Budget > $50k)',
    source: data.source || 'Website',
    type: data.type || 'Enterprise Inquiry',
    campaign: data.campaign,
    city: data.city || 'Bangalore, IN',
    company: data.company || '',
    status: data.status || LeadStatus.NEW,
    pipelineStage: data.pipelineStage || PipelineStage.NEW_INQUIRY,
    assignedCounselor: data.assignedCounselor || {
      name: 'Kaushal Kumar',
      email: 'admin@godigitify.com',
    },
    priority: data.priority || 'medium',
    score: data.score ?? 85,
    notes: data.notes || [],
    callLogs: data.callLogs || [],
    lastContactedAt: data.lastContactedAt,
    nextFollowupAt: data.nextFollowupAt,
    totalFee: data.totalFee || 75000,
    feesPaid: data.feesPaid || 0,
    paymentStatus: data.paymentStatus || 'unpaid',
    tags: data.tags || ['Inbound', 'AI-Ready'],
    hasDeal: data.hasDeal || false,
    dealId: data.dealId,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const existingIdx = current.findIndex((l) => l.id === id);
  let updatedList: CrmLead[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
    // Record activity
    logCrmActivity({
      type: 'Status Change',
      title: `New Lead Created: ${record.name}`,
      details: `Lead captured for ${record.program} from ${record.source}`,
      performedBy: record.assignedCounselor.name,
      leadId: record.id,
      leadName: record.name,
      relatedRecordType: 'Lead',
      relatedRecordName: record.name,
    });
  }

  setStored(CRM_KEYS.LEADS, updatedList);
  notifyCrmChange('leads', record);
  return record;
}

export function updateLeadStatus(id: string, status: LeadStatus): CrmLead | null {
  const current = getCrmLeads();
  const idx = current.findIndex((l) => l.id === id);
  if (idx < 0) return null;

  const lead = current[idx];
  const oldStatus = lead.status;
  lead.status = status;
  lead.updatedAt = new Date().toISOString();

  // Auto-map pipeline stage if appropriate
  if (status === LeadStatus.CONTACTED && lead.pipelineStage === PipelineStage.NEW_INQUIRY) {
    lead.pipelineStage = PipelineStage.CONTACTED;
  } else if (status === LeadStatus.INTERESTED) {
    lead.pipelineStage = PipelineStage.COUNSELING;
  } else if (status === LeadStatus.ADMISSION_IN_PROGRESS) {
    lead.pipelineStage = PipelineStage.APPLICATION_SUBMITTED;
  }

  setStored(CRM_KEYS.LEADS, current);
  logCrmActivity({
    type: 'Status Change',
    title: `Lead status updated to ${status}`,
    details: `Status changed from ${oldStatus} to ${status}`,
    performedBy: lead.assignedCounselor.name,
    leadId: lead.id,
    leadName: lead.name,
    relatedRecordType: 'Lead',
    relatedRecordName: lead.name,
  });

  notifyCrmChange('leads', lead);
  return lead;
}

export function updateLeadStage(id: string, stage: PipelineStage): CrmLead | null {
  const current = getCrmLeads();
  const idx = current.findIndex((l) => l.id === id);
  if (idx < 0) return null;

  const lead = current[idx];
  const oldStage = lead.pipelineStage;
  lead.pipelineStage = stage;
  lead.updatedAt = new Date().toISOString();

  setStored(CRM_KEYS.LEADS, current);
  logCrmActivity({
    type: 'Stage Advance',
    title: `Pipeline Stage advanced to ${stage}`,
    details: `Stage shifted from ${oldStage} to ${stage}`,
    performedBy: lead.assignedCounselor.name,
    leadId: lead.id,
    leadName: lead.name,
    relatedRecordType: 'Lead',
    relatedRecordName: lead.name,
  });

  notifyCrmChange('leads', lead);
  return lead;
}

export function addLeadNote(id: string, text: string, author: string = 'Operations'): CrmLead | null {
  const current = getCrmLeads();
  const lead = current.find((l) => l.id === id);
  if (!lead) return null;

  const newNote = {
    id: `note_${Date.now()}`,
    text: text.trim(),
    author,
    createdAt: new Date().toISOString(),
  };

  lead.notes = [newNote, ...(lead.notes || [])];
  lead.updatedAt = new Date().toISOString();
  setStored(CRM_KEYS.LEADS, current);

  logCrmActivity({
    type: 'Note',
    title: `Note added by ${author}`,
    details: text.trim(),
    performedBy: author,
    leadId: lead.id,
    leadName: lead.name,
    relatedRecordType: 'Lead',
    relatedRecordName: lead.name,
  });

  notifyCrmChange('leads', lead);
  return lead;
}

export function logLeadCall(
  id: string,
  call: { outcome: string; notes: string; durationMinutes: number; performedBy: string }
): CrmLead | null {
  const current = getCrmLeads();
  const lead = current.find((l) => l.id === id);
  if (!lead) return null;

  const newCall = {
    id: `call_${Date.now()}`,
    outcome: call.outcome,
    notes: call.notes,
    durationMinutes: call.durationMinutes,
    performedBy: call.performedBy,
    createdAt: new Date().toISOString(),
  };

  lead.callLogs = [newCall, ...(lead.callLogs || [])];
  lead.lastContactedAt = new Date().toISOString();
  lead.status = LeadStatus.CONTACTED;
  lead.updatedAt = new Date().toISOString();
  setStored(CRM_KEYS.LEADS, current);

  logCrmActivity({
    type: 'Call',
    title: `Call logged (${call.outcome}) - ${call.durationMinutes}m`,
    details: call.notes,
    performedBy: call.performedBy,
    leadId: lead.id,
    leadName: lead.name,
    relatedRecordType: 'Lead',
    relatedRecordName: lead.name,
  });

  notifyCrmChange('leads', lead);
  return lead;
}

export function scheduleLeadFollowup(
  id: string,
  followup: { date: string; time: string; notes?: string; assignedTo?: string }
): CrmLead | null {
  const current = getCrmLeads();
  const lead = current.find((l) => l.id === id);
  if (!lead) return null;

  lead.nextFollowupAt = `${followup.date}T${followup.time || '10:00'}:00.000Z`;
  lead.status = LeadStatus.FOLLOWUP_REQUIRED;
  lead.updatedAt = new Date().toISOString();
  setStored(CRM_KEYS.LEADS, current);

  // Auto create scheduled task in counselor workqueue
  saveCrmTask({
    title: `Follow up with ${lead.name} (${lead.program})`,
    description: followup.notes || 'Scheduled customer follow-up call & technical requirement discussion.',
    type: TaskType.FOLLOW_UP,
    priority: 'high',
    dueDate: followup.date,
    dueTime: followup.time,
    status: TaskStatus.NOT_STARTED,
    assignedTo: followup.assignedTo || lead.assignedCounselor.name,
    relatedRecordType: 'Lead',
    relatedRecordId: lead.id,
    relatedRecordName: lead.name,
    createdBy: lead.assignedCounselor.name,
  });

  notifyCrmChange('leads', lead);
  return lead;
}

export function deleteCrmLead(id: string): boolean {
  const current = getCrmLeads();
  const filtered = current.filter((l) => l.id !== id);
  if (filtered.length !== current.length) {
    setStored(CRM_KEYS.LEADS, filtered);
    notifyCrmChange('leads');
    return true;
  }
  return false;
}

// 1-Click Convert Lead to Deal (Core Spec 7.1)
export function convertLeadToDeal(
  leadId: string,
  dealData: { dealName?: string; amount?: number; closingDate?: string; dealOwner?: string }
): { lead: CrmLead; deal: CrmDeal } | null {
  const currentLeads = getCrmLeads();
  const lead = currentLeads.find((l) => l.id === leadId);
  if (!lead) return null;

  const amount = dealData.amount || lead.totalFee || 75000;
  const stage = DealStage.FOLLOW_UP_REQUIRED;
  const probability = DEAL_STAGE_PROBABILITIES[stage];
  const expectedRevenue = Math.round(amount * (probability / 100));

  const newDeal: CrmDeal = {
    id: `deal_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    dealName: dealData.dealName || `${lead.name} - ${lead.program}`,
    accountName: lead.company || `${lead.name} Enterprises`,
    contactName: lead.name,
    contactEmail: lead.email,
    contactPhone: lead.phone,
    amount,
    stage,
    probability,
    expectedRevenue,
    closingDate: dealData.closingDate || new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0],
    dealType: 'New Business',
    leadSource: lead.source,
    dealOwner: dealData.dealOwner || lead.assignedCounselor.name,
    campaignSource: lead.campaign,
    nextStep: 'Present technical architecture proposal and review milestones',
    description: `Converted from lead ${lead.id}. Program: ${lead.program}.`,
    leadId: lead.id,
    isEnrolled: false,
    stageHistory: [
      {
        fromStage: 'none',
        toStage: stage,
        changedAt: new Date().toISOString(),
        changedBy: lead.assignedCounselor.name,
      },
    ],
    notes: lead.notes || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveCrmDeal(newDeal);

  lead.status = LeadStatus.CONVERTED;
  lead.pipelineStage = PipelineStage.APPLICATION_STARTED;
  lead.hasDeal = true;
  lead.dealId = newDeal.id;
  lead.updatedAt = new Date().toISOString();
  setStored(CRM_KEYS.LEADS, currentLeads);

  // Link or create B2B Account
  saveCrmAccount({
    name: newDeal.accountName,
    industry: 'Technology & Services',
    primaryContactName: lead.name,
    primaryContactEmail: lead.email,
    phone: lead.phone,
    city: lead.city || 'Bangalore, IN',
    country: 'India',
    totalDealsValue: amount,
    activeProjectsCount: 1,
    assignedOwner: newDeal.dealOwner,
  });

  logCrmActivity({
    type: 'Status Change',
    title: `Lead converted to Deal: ${newDeal.dealName}`,
    details: `Created Deal of value ₹${amount.toLocaleString()} in stage ${stage}`,
    performedBy: newDeal.dealOwner,
    leadId: lead.id,
    leadName: lead.name,
    relatedRecordType: 'Deal',
    relatedRecordName: newDeal.dealName,
  });

  notifyCrmChange('leads', lead);
  notifyCrmChange('deals', newDeal);

  return { lead, deal: newDeal };
}

// ======================= DEALS & KANBAN ENGINE =======================

export function getCrmDeals(): CrmDeal[] {
  return getStored<CrmDeal>(CRM_KEYS.DEALS, []);
}

export function saveCrmDeal(data: Partial<CrmDeal>): CrmDeal {
  const current = getCrmDeals();
  const id = data.id || `deal_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
  const stage = data.stage || DealStage.FOLLOW_UP_REQUIRED;
  const probability = DEAL_STAGE_PROBABILITIES[stage];
  const amount = Number(data.amount || 50000);
  const expectedRevenue = Math.round(amount * (probability / 100));

  const record: CrmDeal = {
    id,
    dealName: data.dealName || 'Enterprise Architecture Solution',
    accountName: data.accountName || 'Global Enterprise Client',
    contactName: data.contactName || 'Lead Executive',
    contactEmail: data.contactEmail || 'client@enterprise.com',
    contactPhone: data.contactPhone,
    amount,
    stage,
    probability,
    expectedRevenue,
    closingDate: data.closingDate || new Date(Date.now() + 86400000 * 21).toISOString().split('T')[0],
    dealType: data.dealType || 'New Business',
    leadSource: data.leadSource || 'Inbound Advisory',
    dealOwner: data.dealOwner || 'Kaushal Kumar',
    campaignSource: data.campaignSource,
    nextStep: data.nextStep || 'Deliver statement of work',
    description: data.description || '',
    leadId: data.leadId,
    isEnrolled: stage === DealStage.WON,
    stageHistory: data.stageHistory || [
      {
        fromStage: 'none',
        toStage: stage,
        changedAt: new Date().toISOString(),
        changedBy: data.dealOwner || 'System',
      },
    ],
    notes: data.notes || [],
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const existingIdx = current.findIndex((d) => d.id === id);
  let updatedList: CrmDeal[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.DEALS, updatedList);
  notifyCrmChange('deals', record);
  return record;
}

export function updateDealStage(id: string, toStage: DealStage, changedBy: string = 'User'): CrmDeal | null {
  const current = getCrmDeals();
  const deal = current.find((d) => d.id === id);
  if (!deal) return null;

  const fromStage = deal.stage;
  deal.stage = toStage;
  deal.probability = DEAL_STAGE_PROBABILITIES[toStage];
  deal.expectedRevenue = Math.round(deal.amount * (deal.probability / 100));
  deal.isEnrolled = toStage === DealStage.WON;
  deal.updatedAt = new Date().toISOString();

  deal.stageHistory.push({
    fromStage,
    toStage,
    changedAt: new Date().toISOString(),
    changedBy,
  });

  setStored(CRM_KEYS.DEALS, current);

  logCrmActivity({
    type: 'Stage Advance',
    title: `Deal "${deal.dealName}" moved to ${toStage}`,
    details: `Probability shifted to ${deal.probability}%. Expected Revenue: ₹${deal.expectedRevenue.toLocaleString()}`,
    performedBy: changedBy,
    relatedRecordType: 'Deal',
    relatedRecordName: deal.dealName,
  });

  notifyCrmChange('deals', deal);
  return deal;
}

export function deleteCrmDeal(id: string): boolean {
  const current = getCrmDeals();
  const filtered = current.filter((d) => d.id !== id);
  if (filtered.length !== current.length) {
    setStored(CRM_KEYS.DEALS, filtered);
    notifyCrmChange('deals');
    return true;
  }
  return false;
}

// ======================= TASKS ENGINE =======================

export function getCrmTasks(): CrmTask[] {
  return getStored<CrmTask>(CRM_KEYS.TASKS, []);
}

export function saveCrmTask(data: Partial<CrmTask>): CrmTask {
  const current = getCrmTasks();
  const id = data.id || `task_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;

  const record: CrmTask = {
    id,
    title: data.title || 'Follow up with customer',
    description: data.description || '',
    type: data.type || TaskType.CALL,
    priority: data.priority || 'medium',
    dueDate: data.dueDate || new Date().toISOString().split('T')[0],
    dueTime: data.dueTime || '11:00 AM',
    status: data.status || TaskStatus.NOT_STARTED,
    assignedTo: data.assignedTo || 'Kaushal Kumar',
    relatedRecordType: data.relatedRecordType || 'Lead',
    relatedRecordId: data.relatedRecordId || '',
    relatedRecordName: data.relatedRecordName || '',
    isCompleted: data.isCompleted || false,
    createdBy: data.createdBy || 'Admin',
    createdAt: data.createdAt || new Date().toISOString(),
  };

  const existingIdx = current.findIndex((t) => t.id === id);
  let updatedList: CrmTask[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.TASKS, updatedList);
  notifyCrmChange('tasks', record);
  return record;
}

export function toggleTaskCompleted(id: string): CrmTask | null {
  const current = getCrmTasks();
  const task = current.find((t) => t.id === id);
  if (!task) return null;

  task.isCompleted = !task.isCompleted;
  task.status = task.isCompleted ? TaskStatus.COMPLETED : TaskStatus.IN_PROGRESS;
  task.completedAt = task.isCompleted ? new Date().toISOString() : undefined;

  setStored(CRM_KEYS.TASKS, current);
  notifyCrmChange('tasks', task);
  return task;
}

export function deleteCrmTask(id: string): boolean {
  const current = getCrmTasks();
  const filtered = current.filter((t) => t.id !== id);
  if (filtered.length !== current.length) {
    setStored(CRM_KEYS.TASKS, filtered);
    notifyCrmChange('tasks');
    return true;
  }
  return false;
}

// ======================= ACCOUNTS ENGINE =======================

export function getCrmAccounts(): CrmAccount[] {
  return getStored<CrmAccount>(CRM_KEYS.ACCOUNTS, []);
}

export function saveCrmAccount(data: Partial<CrmAccount>): CrmAccount {
  const current = getCrmAccounts();
  const id = data.id || `acc_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;

  const record: CrmAccount = {
    id,
    name: data.name || 'Enterprise Client',
    industry: data.industry || 'Technology / FinTech',
    website: data.website || '',
    tier: data.tier || 'Enterprise',
    annualRevenue: data.annualRevenue || '$5M - $20M',
    primaryContactName: data.primaryContactName || 'Chief Technology Officer',
    primaryContactEmail: data.primaryContactEmail || 'cto@client.com',
    phone: data.phone || '',
    city: data.city || 'Bangalore, IN',
    country: data.country || 'India',
    totalDealsValue: data.totalDealsValue || 0,
    activeProjectsCount: data.activeProjectsCount || 1,
    assignedOwner: data.assignedOwner || 'Kaushal Kumar',
    createdAt: data.createdAt || new Date().toISOString(),
  };

  const existingIdx = current.findIndex((a) => a.id === id);
  let updatedList: CrmAccount[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.ACCOUNTS, updatedList);
  notifyCrmChange('accounts', record);
  return record;
}

// ======================= CAMPAIGNS & ROI ENGINE =======================

export function getCrmCampaigns(): CrmCampaign[] {
  return getStored<CrmCampaign>(CRM_KEYS.CAMPAIGNS, []);
}

export function saveCrmCampaign(data: Partial<CrmCampaign>): CrmCampaign {
  const current = getCrmCampaigns();
  const id = data.id || `camp_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
  const actualCost = Number(data.actualCost || 25000);
  const expectedRevenue = Number(data.expectedRevenue || 150000);
  const roi = actualCost > 0 ? Math.round(((expectedRevenue - actualCost) / actualCost) * 100) : 0;

  const record: CrmCampaign = {
    id,
    name: data.name || 'Autonomous AI Architectures Webinar',
    type: data.type || 'Webinar',
    status: data.status || 'Active',
    startDate: data.startDate || new Date().toISOString().split('T')[0],
    endDate: data.endDate || new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0],
    budgetedCost: Number(data.budgetedCost || 30000),
    actualCost,
    expectedRevenue,
    leadsGenerated: Number(data.leadsGenerated || 0),
    conversionsCount: Number(data.conversionsCount || 0),
    roi,
    targetAudience: data.targetAudience || 'CTOs, Engineering VPs, Enterprise Architects',
    description: data.description || '',
    ownerName: data.ownerName || 'Kaushal Kumar',
    createdAt: data.createdAt || new Date().toISOString(),
  };

  const existingIdx = current.findIndex((c) => c.id === id);
  let updatedList: CrmCampaign[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.CAMPAIGNS, updatedList);
  notifyCrmChange('campaigns', record);
  return record;
}

// ======================= TARGETS & FORECASTS ENGINE =======================

export function getCrmTargets(): CrmTarget[] {
  return getStored<CrmTarget>(CRM_KEYS.TARGETS, []);
}

export function saveCrmTarget(data: Partial<CrmTarget>): CrmTarget {
  const current = getCrmTargets();
  const id = data.id || `target_${Date.now().toString(36)}`;

  const record: CrmTarget = {
    id,
    owner: data.owner || 'All',
    periodType: data.periodType || 'quarterly',
    periodKey: data.periodKey || '2026-Q4',
    targetAmount: Number(data.targetAmount || 1500000),
    currency: data.currency || 'INR',
    notes: data.notes || '',
    createdBy: data.createdBy || 'Operations Lead',
    createdAt: data.createdAt || new Date().toISOString(),
  };

  const existingIdx = current.findIndex((t) => t.id === id);
  let updatedList: CrmTarget[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.TARGETS, updatedList);
  notifyCrmChange('targets', record);
  return record;
}

// ======================= DOCUMENTS VAULT =======================

export function getCrmDocuments(): CrmDocument[] {
  return getStored<CrmDocument>(CRM_KEYS.DOCUMENTS, []);
}

export function saveCrmDocument(data: Partial<CrmDocument>): CrmDocument {
  const current = getCrmDocuments();
  const id = data.id || `doc_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;

  const record: CrmDocument = {
    id,
    title: data.title || 'Statement of Work',
    originalFileName: data.originalFileName || 'SOW_Godigitify_Architecture.pdf',
    fileType: data.fileType || 'application/pdf',
    fileSizeBytes: data.fileSizeBytes || 2450000,
    category: data.category || 'Proposal',
    relatedTo: data.relatedTo || {
      module: 'General',
      recordId: '',
      recordTitle: 'Godigitify Global',
    },
    description: data.description || '',
    uploadedBy: data.uploadedBy || 'Lead Architect',
    downloadUrl: data.downloadUrl || '#',
    createdAt: data.createdAt || new Date().toISOString(),
  };

  const existingIdx = current.findIndex((d) => d.id === id);
  let updatedList: CrmDocument[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = record;
  } else {
    updatedList = [record, ...current];
  }

  setStored(CRM_KEYS.DOCUMENTS, updatedList);
  notifyCrmChange('documents', record);
  return record;
}

// ======================= ACTIVITIES AUDIT LOG =======================

export function getCrmActivities(): CrmActivity[] {
  return getStored<CrmActivity>(CRM_KEYS.ACTIVITIES, []);
}

export function logCrmActivity(activity: Omit<CrmActivity, 'id' | 'createdAt'>): CrmActivity {
  const current = getCrmActivities();
  const record: CrmActivity = {
    id: `act_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`,
    ...activity,
    createdAt: new Date().toISOString(),
  };

  const updated = [record, ...current].slice(0, 100); // keep last 100 audit events
  setStored(CRM_KEYS.ACTIVITIES, updated);
  notifyCrmChange('activities', record);
  return record;
}

// ======================= TEAMSPACES =======================

export function getCrmTeamspaces(): CrmTeamspace[] {
  return getStored<CrmTeamspace>(CRM_KEYS.TEAMSPACES, [
    {
      id: 'ts_sales',
      name: 'Sales & Account Executives',
      slug: 'sales',
      code: 'SLS',
      department: 'Sales & Business Development',
      color: '#47216B',
      description: 'Prospect pipeline, deal velocity, enterprise agreements',
      ownerName: 'Kaushal Kumar',
      ownerEmail: 'admin@godigitify.com',
      members: ['admin@godigitify.com', 'sales@godigitify.com'],
      modules: ['leads', 'deals', 'tasks', 'forecasts'],
      isActive: true,
      isDefault: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'ts_eng',
      name: 'Engineering & Solutions Delivery',
      slug: 'engineering',
      code: 'ENG',
      department: 'Software Engineering',
      color: '#0284C7',
      description: 'Technical scoping, customer proof of concepts, architecture delivery',
      ownerName: 'Lead Architect',
      ownerEmail: 'tech@godigitify.com',
      members: ['tech@godigitify.com'],
      modules: ['deals', 'tasks', 'documents'],
      isActive: true,
      isDefault: false,
      createdAt: new Date().toISOString(),
    },
  ]);
}

