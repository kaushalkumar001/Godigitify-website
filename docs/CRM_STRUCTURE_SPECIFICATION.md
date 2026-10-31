# GoDigitify™ & TechLearns™ Enterprise CRM Architecture & Technical Blueprint

> **Reference Blueprint & System Specification**  
> This document specifies the complete, production-grade architecture of the **TechLearns Enterprise CRM**. It provides a 1-to-1 blueprint designed to be copied directly into the **GoDigitify** codebase to replicate or customize a high-performance, multi-module CRM.

---

## 📑 Table of Contents

1. [Executive Overview & Tech Stack](#1-executive-overview--tech-stack)
2. [High-Level Architecture & Entity Relationship Diagram](#2-high-level-architecture--entity-relationship-diagram)
3. [Complete Data Models & MongoDB Schemas](#3-complete-data-models--mongodb-schemas)
4. [Backend API Reference & Endpoints](#4-backend-api-reference--endpoints)
5. [Frontend Architecture & Page Routes](#5-frontend-architecture--page-routes)
6. [Shared CRM UI Component Engine](#6-shared-crm-ui-component-engine)
7. [Business Logic, Pipelines & Lifecycle Automations](#7-business-logic-pipelines--lifecycle-automations)
8. [GoDigitify Adaptation Blueprint (How to Port)](#8-godigitify-adaptation-blueprint-how-to-port)
9. [Deployment & Environment Configuration](#9-deployment--environment-configuration)

---

## 1. Executive Overview & Tech Stack

The CRM is a modular, multi-tenant enterprise relationship management system built to manage the full prospect-to-revenue lifecycle: lead ingestion, omnichannel attribution, counselor/sales rep assignment, deal pipeline velocity, task management, document vaulting, marketing campaign ROI, and revenue forecasting.

### Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 16 (App Router) + React 19** | Server/Client components, dynamic routing, Turbopack |
| **UI Design System** | **Tailwind CSS + Custom Scoped CSS** | Responsive data tables, Kanban boards, interactive charts |
| **Icons & Utilities** | **Lucide React + React Icons** | Standardized iconography across modules |
| **Backend Framework** | **NestJS 10 (TypeScript)** | Modular architecture, Dependency Injection, Swagger docs |
| **Database** | **MongoDB Atlas / Azure Cosmos DB** | Scalable JSON document store via **Mongoose ORM** / **Prisma** |
| **Cloud Storage** | **Azure Blob Storage (`@azure/storage-blob`)** | Secure document vault (proposals, contracts, briefs) |
| **Auth & Security** | **JWT Bearer Auth + Passport Guards** | RBAC, secure cookies, token verification |
| **Communication** | **Azure ACS + AiSensy WhatsApp** | Automated emails, transactional templates, WhatsApp alerts |

---

## 2. High-Level Architecture & Entity Relationship Diagram

```
+-------------------------------------------------------------------------------------------------+
|                                    GODIGITIFY / TECHLEARNS CRM                                  |
+-------------------------------------------------------------------------------------------------+
                                                 |
         +---------------------------------------+---------------------------------------+
         |                                       |                                       |
         v                                       v                                       v
+-------------------+                   +-------------------+                   +-------------------+
|    LEADS MODULE   |                   |    DEALS MODULE   |                   |   ACCOUNTS/CLIENTS|
| - Ingestion (Web) | ===[ Convert ]==> | - 5-Stage Kanban  | <===[ Associated ]| - Corporate B2B   |
| - Lead Scoring    |                   | - Weighted Value  |                   | - Institutions    |
| - Call Logs/Notes |                   | - Expected Rev    |                   | - Primary Contact |
+---------+---------+                   +---------+---------+                   +---------+---------+
          |                                       |                                       |
          +-------------------+-------------------+-------------------+-------------------+
                              |                                       |
                              v                                       v
                    +-------------------+                   +-------------------+
                    |    ACTIVITIES     |                   |  DOCUMENTS VAULT  |
                    | - Calls, Meetings |                   | - Azure Blob      |
                    | - Daily Workqueue |                   | - SOW, Proposals  |
                    | - Counselor Tasks |                   | - Contracts, NDAs |
                    +-------------------+                   +-------------------+
                              |                                       |
                              v                                       v
                    +-------------------+                   +-------------------+
                    |   OUTREACH & ROI  |                   |     FORECASTS     |
                    | - Campaigns       |                   | - Quotas & Targets|
                    | - Ad Spend vs Rev |                   | - Weighted Rev    |
                    | - UTM Attribution |                   | - Period Trends   |
                    +-------------------+                   +-------------------+
```

---

## 3. Complete Data Models & MongoDB Schemas

All schemas reside in `backend/src/modules/crm/schemas/` and are registered in `crm.module.ts`.

### 3.1 Lead Model (`crm_leads`)
**File:** `backend/src/modules/crm/schemas/crm-lead.schema.ts`

```typescript
export enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  INTERESTED = 'interested',
  COUNSELING_SCHEDULED = 'counseling_scheduled',
  FOLLOWUP_REQUIRED = 'followup_required',
  ADMISSION_IN_PROGRESS = 'admission_in_progress',
  CONVERTED = 'converted',
  LOST = 'lost',
}

export enum PipelineStage {
  NEW_INQUIRY = 'new_inquiry',
  CONTACTED = 'contacted',
  COUNSELING = 'counseling',
  APPLICATION_STARTED = 'application_started',
  APPLICATION_SUBMITTED = 'application_submitted',
  ADMISSION_CONFIRMED = 'admission_confirmed',
  ENROLLED = 'enrolled',
  LOST = 'lost',
}

export class CrmLead {
  name: string;
  email: string;
  countryCode: string; // e.g. '+91'
  phone: string;
  program: string; // Course name or Service name
  experience: string; // '0 - 1 years', 'Fresher', etc.
  source: string; // 'Website', 'Google Ads', 'LinkedIn', etc.
  type: string; // 'CRM Lead', 'Inquiry', etc.
  campaign: string; // Associated marketing campaign
  city: string;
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
    createdAt: Date;
  }>;
  callLogs: Array<{
    id: string;
    outcome: string; // 'Connected', 'Busy', 'Callback Requested', 'Wrong Number'
    notes: string;
    durationMinutes: number;
    performedBy: string;
    createdAt: Date;
  }>;
  lastContactedAt: Date;
  nextFollowupAt: Date;
  admissionReferenceId: string;
  studentId: string;
  totalFee: number;
  feesPaid: number;
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  tags: string[];
  linkedRecordType: string; // 'popup_lead', 'quick_enquiry', 'book_slot'
  linkedRecordId: string;
  followupStatus: 'required' | 'not_required' | 'none';
  hasDeal: boolean;
  dealId: string;
  isMovedToLead: boolean;
}
```

### 3.2 Deal Model (`crm_deals`)
**File:** `backend/src/modules/crm/schemas/crm-deal.schema.ts`

```typescript
export enum DealStage {
  ON_HOLD = 'on_hold',                   // 20% Probability, Pipeline Category
  FOLLOW_UP_REQUIRED = 'follow_up_required', // 50% Probability, Pipeline Category
  WON = 'won',                           // 100% Probability, Closed Category
  LOST = 'lost',                         // 0% Probability, Omitted Category
  DISQUALIFIED = 'disqualified',         // 0% Probability, Omitted Category
}

export class CrmDeal {
  dealName: string;
  accountName: string; // Company / Organization
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  amount: number; // Value in INR / USD
  stage: DealStage;
  probability: number; // Automatically derived from stage
  expectedRevenue: number; // amount * (probability / 100)
  closingDate: Date;
  dealType: 'New Business' | 'Existing Customer' | 'Partner Project';
  leadSource: string;
  dealOwner: string; // Sales Exec / Counselor
  campaignSource: string;
  nextStep: string;
  description: string;
  lostReason: string;
  disqualificationReason: string;
  nextFollowupDate: Date;
  leadId: string; // Relation to CrmLead
  contactId: string;
  enrolledStudentId: string;
  isEnrolled: boolean;
  stageHistory: Array<{
    fromStage: string;
    toStage: string;
    changedAt: Date;
    changedBy: string;
  }>;
  notes: Array<{
    id: string;
    text: string;
    author: string;
    createdAt: Date;
  }>;
}
```

### 3.3 Task & Workqueue Model (`crm_tasks`)
**File:** `backend/src/modules/crm/schemas/crm-task.schema.ts`

```typescript
export enum TaskType {
  CALL = 'call',
  FOLLOW_UP = 'follow_up',
  COUNSELING = 'counseling',
  DOCUMENTATION = 'documentation',
  FEE_REMINDER = 'fee_reminder',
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

export class CrmTask {
  title: string;
  description: string;
  type: TaskType;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // e.g. '11:00 AM'
  status: TaskStatus;
  assignedTo: string;
  relatedRecordType: 'Lead' | 'Deal' | 'Contact' | 'Account' | 'General';
  relatedRecordId: string;
  relatedRecordName: string;
  completedAt: Date;
  isCompleted: boolean;
  createdBy: string;
}
```

### 3.4 Activity Audit Log Model (`crm_activities`)
**File:** `backend/src/modules/crm/schemas/crm-activity.schema.ts`

```typescript
export class CrmActivity {
  type: 'Call' | 'Meeting' | 'Note' | 'Email' | 'Status Change' | 'Stage Advance';
  title: string;
  details: string;
  outcome: string;
  performedBy: string;
  leadId: string;
  leadName: string;
  course: string;
  taskId: string;
  relatedRecordType: 'Lead' | 'Deal' | 'Contact' | 'Account';
  relatedRecordName: string;
  contactName: string;
  accountName: string;
  dealName: string;
}
```

### 3.5 Marketing Campaign Model (`crm_campaigns`)
**File:** `backend/src/modules/crm/schemas/crm-campaign.schema.ts`

```typescript
export class CrmCampaign {
  name: string;
  type: 'College Workshop' | 'Campus Outreach' | 'Corporate Training' | 'Webinar' | 'Email Campaign' | 'Digital Ads' | 'Partnership Outreach' | 'Other';
  status: 'Planning' | 'Scheduled' | 'Active' | 'Completed' | 'Cancelled';
  startDate: Date;
  endDate: Date;
  budgetedCost: number;
  actualCost: number;
  expectedRevenue: number;
  leadsGenerated: number;
  conversionsCount: number;
  roi: number; // Calculated ((Revenue - Cost) / Cost) * 100
  targetAudience: string;
  description: string;
  ownerName: string;
}
```

### 3.6 Sales Quota & Forecast Model (`crm_targets`)
**File:** `backend/src/modules/crm/schemas/crm-target.schema.ts`

```typescript
export class CrmTarget {
  owner: string; // e.g. 'Kaushal Kumar' or 'All'
  periodType: 'monthly' | 'quarterly' | 'yearly';
  periodKey: string; // e.g. '2026-10', '2026-Q4', '2026'
  targetAmount: number; // Target in INR / USD
  currency: string;
  notes: string;
  createdBy: string;
}
```

### 3.7 Cloud Documents Model (`crm_documents`)
**File:** `backend/src/modules/crm/schemas/crm-document.schema.ts`

```typescript
export class CrmDocument {
  title: string;
  originalFileName: string;
  storageFileName: string; // Azure Blob container path
  fileType: string; // MIME type (e.g. application/pdf)
  fileExtension: string; // .pdf, .docx, .png
  fileSizeBytes: number;
  category: 'Proposal' | 'Contract' | 'Partnership' | 'Brochure' | 'Presentation' | 'Invoice' | 'Other';
  relatedTo: {
    module: 'General' | 'Deal' | 'Lead' | 'Account' | 'Contact';
    recordId: string;
    recordTitle: string;
  };
  description: string;
  uploadedBy: string;
}
```

### 3.8 Departmental Teamspace Model (`crm_teamspaces`)
**File:** `backend/src/modules/crm/schemas/crm-teamspace.schema.ts`

```typescript
export class CrmTeamspace {
  name: string;
  slug: string; // Unique URL slug
  code: string; // e.g. 'SLS', 'MKT', 'OPS'
  department: string;
  color: string; // Hex color code
  description: string;
  ownerName: string;
  ownerEmail: string;
  members: string[]; // List of user emails
  modules: string[]; // Active modules e.g. ['leads', 'deals', 'tasks', 'campaigns']
  isActive: boolean;
  isDefault: boolean;
}
```

---

## 4. Backend API Reference & Endpoints

Base Route: `/api/admin/crm` (protected by `JwtAuthGuard`).

### 4.1 Dashboard & Live Options
| Method | Endpoint | Query / Body Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/dashboard` | `funnelTimeframe`, `courseTimeframe`, `sourceTimeframe`, `trendsMonths` | Top-level KPI stats, conversion funnel counts, monthly trends |
| `GET` | `/options` | None | Returns distinct live counselors, programs/services, and sources |

### 4.2 Leads Module
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/leads` | `search`, `status`, `stage`, `course`, `counselor`, `page`, `limit`, `sortField`, `sortOrder` | Paginated lead catalog with multi-field filtering |
| `POST` | `/leads` | `CreateLeadDto` | Create a new lead with automatic counselor assignment |
| `GET` | `/leads/:id` | `:id` | Get full lead detail with timeline, call logs, notes |
| `PUT` | `/leads/:id` | `UpdateLeadDto` | Edit complete lead profile |
| `PATCH`| `/leads/:id/status` | `{ status: LeadStatus }` | Quick status change |
| `PATCH`| `/leads/:id/stage` | `{ stage: PipelineStage }` | Advance or revert pipeline stage |
| `PATCH`| `/leads/:id/counselor` | `{ counselorName, counselorEmail }` | Reassign lead owner |
| `POST` | `/leads/:id/notes` | `{ text: string }` | Add a note to lead activity stream |
| `DELETE`| `/leads/:id/notes/:noteId` | `:id`, `:noteId` | Delete specific note |
| `POST` | `/leads/:id/calls` | `LogCallDto` (`outcome`, `notes`, `durationMinutes`) | Log a phone call with timestamp |
| `POST` | `/leads/:id/followup` | `{ date, time, notes }` | Schedule follow-up date and auto-create task |
| `POST` | `/leads/:id/move-to-followup`| `:id` | Transfer lead directly to counselor follow-up queue |
| `POST` | `/leads/:id/convert` | `ConvertLeadDto` (`dealName`, `amount`, `closingDate`) | Convert lead into Deal + Contact |
| `DELETE`| `/leads/:id` | `:id` | Remove lead record |
| `POST` | `/leads/bulk` | `{ action: 'delete' \| 'assign' \| 'status', ids: string[], ... }` | Perform bulk operations |

### 4.3 Deals & Pipeline Module
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/deals` | `search`, `stage`, `dealType`, `dealOwner`, `page`, `limit` | Retrieve deals list or Kanban lanes |
| `GET` | `/deals/analytics` | None | Total pipeline value, weighted revenue, stage breakdown |
| `POST` | `/deals` | `CreateDealDto` | Create deal with auto-calculated expected revenue |
| `GET` | `/deals/:id` | `:id` | Get deal details and stage progression history |
| `PUT` | `/deals/:id` | `UpdateDealDto` | Edit deal fields |
| `PATCH`| `/deals/:id/stage` | `{ stage: DealStage }` | Drag-and-drop Kanban stage change + history append |
| `POST` | `/deals/:id/move-to-enrolled` | `:id` | Mark deal Won and trigger student/client onboarding |
| `POST` | `/deals/:id/notes` | `{ text: string }` | Attach note to deal |
| `DELETE`| `/deals/:id` | `:id` | Remove deal |

### 4.4 Tasks & Counselor Workqueue
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/tasks` | `filter`, `assignedTo`, `priority`, `status`, `search`, `page`, `limit` | Paginated tasks with date and overdue filters |
| `GET` | `/tasks/summary` | None | Summary counts (overdue, due today, upcoming, completed) |
| `GET` | `/workqueue/summary` | None | Counselor-specific daily agenda counts |
| `POST` | `/tasks` | `CreateTaskDto` | Create new action item or follow-up |
| `PATCH`| `/tasks/:id/toggle` | `{ completed: boolean }` | Quick checkbox completion toggle |
| `PUT` | `/tasks/:id` | `UpdateTaskDto` | Update task details |
| `DELETE`| `/tasks/:id` | `:id` | Delete task |

### 4.5 Forecasts & Quota Targets
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/forecasts` | None | Combined quota vs actual revenue & pipeline coverage |
| `GET` | `/forecasts/deals` | None | Deals categorized into Pipeline, Best Case, Committed, Closed |
| `GET` | `/forecasts/targets` | `periodType`, `periodKey` | Retrieve sales targets for period |
| `POST` | `/forecasts/targets` | `SetTargetDto` (`owner`, `periodType`, `periodKey`, `targetAmount`) | Upsert quota target |

### 4.6 Documents Vault (Azure Blob Integrated)
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/documents` | `category`, `search`, `module` | Filterable list of all uploaded documents |
| `POST` | `/documents` | `multipart/form-data` (`file`, `title`, `category`, `relatedTo`) | Stream directly to Azure Blob and record in DB |
| `GET` | `/documents/:id/download` | `:id` | 302 Redirect to Azure Blob SAS / CDN URL |
| `DELETE`| `/documents/:id` | `:id` | Delete blob from Azure container and remove DB record |

### 4.7 Campaigns & Outreach
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/campaigns` | `status`, `type`, `search` | List all marketing campaigns |
| `GET` | `/campaigns/analytics` | None | Total budget, actual spend, leads generated, net ROI |
| `POST` | `/campaigns` | `CreateCampaignDto` | Launch new outreach campaign |
| `PUT` | `/campaigns/:id` | `UpdateCampaignDto` | Edit campaign details and metrics |
| `DELETE`| `/campaigns/:id` | `:id` | Delete campaign |

### 4.8 Departmental Teamspaces
| Method | Endpoint | Payload / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/teamspaces` | None | List all teamspaces |
| `POST` | `/teamspaces` | `CreateTeamspaceDto` | Provision new department workspace |
| `PUT` | `/teamspaces/:id` | `UpdateTeamspaceDto` | Update workspace settings, modules, members |
| `DELETE`| `/teamspaces/:id` | `:id` | Delete workspace |

---

## 5. Frontend Architecture & Page Routes

All CRM frontend routes live inside `frontend/src/app/admin/crm/` (and integrated in `/admin`).

```
frontend/src/app/admin/crm/
├── page.tsx                      # Master Command Center (Executive KPI Dashboard)
├── teamspaces.css                # Department workspace styling
│
├── leads/
│   ├── page.tsx                  # Leads Table, Filters, Lead Profile Drawer, New Lead Modal
│   └── leads.css                 # Leads-specific styles
│
├── deals/
│   ├── page.tsx                  # 5-Stage Visual Kanban Board + List View, Move to Enrolled
│   └── deals.css                 # Deal cards and stage styling
│
├── pipeline/
│   └── page.tsx                  # Dedicated Pipeline Stage View & Funnel Flow
│
├── contacts/
│   ├── page.tsx                  # Master Contacts Directory (Students, Partners, Prospects)
│   └── contacts-modal.css        # Contact edit and creation modal styling
│
├── accounts/
│   ├── page.tsx                  # B2B Accounts, Colleges, Corporate Partners
│   └── accounts.css              # Account hierarchy styling
│
├── tasks/
│   ├── page.tsx                  # Counselor Task Manager, Due Dates, Priority Badges
│   └── tasks.css                 # Task checklist styling
│
├── workqueue/
│   └── page.tsx                  # Counselor Action Center (Overdue, Due Today, Calls Pending)
│
├── follow-ups/
│   ├── page.tsx                  # Follow-up Schedule, Calendar / List Views, Quick Call Log
│   └── follow-ups.css            # Follow-up badge styling
│
├── activities/
│   ├── page.tsx                  # Global Audit Trail of all actions, calls, emails, notes
│   └── activities.css            # Timeline styling
│
├── campaigns/
│   ├── page.tsx                  # Campaign Tracker, Budget vs Actual Spend, ROI Analytics
│   └── campaigns.css             # Campaign card styling
│
├── forecasts/
│   ├── page.tsx                  # Revenue Projections, Quotas, Weighted Pipeline Categories
│   └── forecasts.css             # Forecast bar and target cards
│
├── documents/
│   ├── page.tsx                  # Azure Document Vault (Proposals, Contracts, Brochures)
│   └── documents.css             # File upload and file type icon styling
│
└── communication/
    └── page.tsx                  # WhatsApp, Email & SMS Outbound Communication Center
```

---

## 6. Shared CRM UI Component Engine

Located in `frontend/src/components/admin/crm/`, these components power uniform UX across all CRM sub-pages:

### 6.1 `CRMViewSwitcher.tsx`
Provides instant switching between 4 standard presentation modes:
- **Table Mode:** High-density, sortable, column-managed tabular layout with checkboxes.
- **Kanban Mode:** Stage-grouped swimlanes with card drag-and-drop or stage dropdowns.
- **Grid Mode:** Visual responsive cards with avatar badges, tags, and quick-action menus.
- **Chart Mode:** Aggregated metrics, pie/donut charts, and conversion drop-off visualizations.

### 6.2 `useCRMViewPreference.ts`
Custom hook that syncs the user's active view mode with `localStorage` per module (e.g. `godigitify_crm_leads_view_mode`), so preferences persist across browser reloads.

### 6.3 `CRMKanbanView.tsx`
Reusable drag-and-drop Kanban container. Accepts columns, items, stage-update callbacks, and card render templates.

### 6.4 `CRMChartView.tsx`
Renders lightweight SVG bar graphs, donut breakdowns, and funnel stages without bulky third-party chart dependencies.

### 6.5 `CRMExportButton.tsx`
Client-side CSV generator with automatic formatting, custom date range filtering, and clean column extraction.

### 6.6 `CRMImportModal.tsx`
Bulk CSV file reader with automated column-mapping heuristics, data validation, and batch API dispatch.

### 6.7 `CRMDeleteConfirmModal.tsx`
Safety confirmation modal for bulk or single record deletion with itemized summaries.

---

## 7. Business Logic, Pipelines & Lifecycle Automations

### 7.1 Lead Lifecycle Progression
```
[Web Form Ingestion]
  (Contact / Onboarding / Inquiry)
            |
            v
       [Status: NEW] ───> [PipelineStage: NEW_INQUIRY]
            |
   (Sales Engineer / AE Assigned)
            |
            v
     [Status: CONTACTED] ───> [PipelineStage: CONTACTED]
            |
     (Call Logged / Technical Discovery)
            |
            v
    [Status: INTERESTED] ───> [PipelineStage: COUNSELING]
            |
            +───────────────────────────+
            |                           |
            v                           v
  [1-Click Convert to DEAL]     [Mark as LOST]
  - Creates CrmDeal             - Records lostReason
  - Sets Amount & ClosingDate   - Archive from queue
```

### 7.2 Deal Probability & Weighted Pipeline Mechanics
When a deal is created or its stage is altered, the backend automatically calculates `expectedRevenue`:
$$\text{Expected Revenue} = \text{Amount} \times \left(\frac{\text{Stage Probability}}{100}\right)$$

| Stage Key | Label | Probability | Forecast Category |
| :--- | :--- | :---: | :--- |
| `on_hold` | On Hold / Initial Discovery | 20% | Pipeline |
| `follow_up_required` | Follow-up Required / Proposal | 50% | Pipeline |
| `won` | Closed Won | 100% | Closed |
| `lost` | Closed Lost | 0% | Omitted |
| `disqualified` | Disqualified | 0% | Omitted |

### 7.3 Multi-Channel Campaign Attribution
Incoming leads carry UTM query parameters (`utm_source`, `utm_medium`, `utm_campaign`). The backend resolves the matching `CrmCampaign` by name/slug and automatically increments:
- `leadsGenerated += 1`
- `conversionsCount += 1` (when deal reaches `won`)
- Recalculates campaign ROI:
  $$\text{ROI (\%)} = \frac{\text{Generated Revenue} - \text{Actual Cost}}{\text{Actual Cost}} \times 100$$

---

## 8. GoDigitify Adaptation Blueprint (How to Port)

To adapt this CRM codebase for **GoDigitify** (digital agency, web/app development, IT consulting), apply the following mapping:

### 8.1 Domain Terminology Mapping

| TechLearns Concept (EdTech) | GoDigitify Replacement (IT Services / Agency) |
| :--- | :--- |
| **Course / Program** | **Service Offering** (*Custom Web Dev, AI Agent Engineering, Cloud Migration, Mobile App*) |
| **Admission / Enrollment** | **Client Project / Retainer Contract** |
| **Counselor** | **Account Executive / Sales Engineer** |
| **Student** | **Client / Organization Sponsor** |
| **Fee Structure / Tuition** | **Project Budget / Retainer Milestone** |
| **Campus / Center** | **Service Delivery Hub / Client Geography** |
| **College Workshop Campaign** | **Enterprise Webinar / B2B Outreach Campaign** |

---

## 9. Deployment & Environment Configuration

### Backend `.env` Keys Required
```env
# MongoDB Connection
DATABASE_URL="mongodb://localhost:27017/godigitify?authSource=admin&directConnection=true"

# JWT Authentication
JWT_SECRET=godigitify_super_secret_jwt_access_token_key_2026_prod

# Azure Blob Storage (Document Vault)
AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=https;AccountName=<account>;AccountKey=<key>;EndpointSuffix=core.windows.net
AZURE_STORAGE_ACCOUNT_NAME=<account_name>
AZURE_STORAGE_CONTAINER_NAME=crm-documents

# Port & Environment
PORT=4000
NODE_ENV=production
```

### Client `.env.production` Keys Required
```env
NEXT_PUBLIC_API_URL=https://app-godigitify-prod-cin.azurewebsites.net/api/v1
NEXT_PUBLIC_SITE_URL=https://godigitify.com
```

---

*Authored by the Google Antigravity Engineering Pair • October 2026*  
*Repository Source Reference: `techlearns/backend/src/modules/crm` & `techlearns/client/src/app/admin/crm`*

