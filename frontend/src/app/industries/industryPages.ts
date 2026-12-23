/**
 * Page content for /industries/[slug].
 * Kept apart from industriesData.ts so the navbar never ships this copy.
 *
 * `stages` drive the scroll story: stage N is painted onto station N of the
 * 3D model in _components/industryScene.ts, so keep exactly four per sector.
 */
export interface IndustryPageContent {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  lede: string;
  stages: { name: string; title: string; body: string }[];
  problemsTitle: string;
  problems: { problem: string; answer: string }[];
  builds: { title: string; body: string }[];
  services: { id: string; label: string; why: string }[];
  solutions: { id: string; label: string; why: string }[];
  standards: { name: string; note: string }[];
  faqs: { q: string; a: string }[];
}

export const INDUSTRY_PAGES: Record<string, IndustryPageContent> = {
  healthcare: {
    metaTitle: "Healthcare Software Development & AI | Godigitify",
    metaDescription:
      "Patient portals, telehealth, clinical workflow automation and secure health-data platforms for hospitals, clinics and health-tech teams.",
    headline: "Software that gives clinicians their time back",
    lede: "We build patient apps, clinical workflows and health-data platforms that connect booking, care and follow-up, with privacy designed in from the first sprint.",
    stages: [
      { name: "Book", title: "The patient books in a minute", body: "Self-service appointments, digital intake forms and reminders, so the front desk stops working the phones." },
      { name: "Consult", title: "The clinician sees one record", body: "History, vitals, prescriptions and notes on one screen, in person or over video." },
      { name: "Results", title: "Results arrive where they are needed", body: "Lab and imaging systems feed the record automatically, with access limited by role and logged every time." },
      { name: "Follow up", title: "Care continues at home", body: "Medication reminders, remote check-ins and alerts that reach the care team before a small problem becomes an admission." },
    ],
    problemsTitle: "Where healthcare teams lose time",
    problems: [
      { problem: "Patient data sits in separate hospital, lab and billing systems", answer: "An integration layer that keeps one current patient record" },
      { problem: "Clinicians spend evenings finishing notes", answer: "Assisted documentation that drafts, and a clinician who approves" },
      { problem: "Missed appointments leave gaps in the day", answer: "Reminders, easy rescheduling and an automatic waitlist" },
      { problem: "Audits mean weeks of collecting evidence", answer: "Access logs, consent records and retention rules built into the platform" },
    ],
    builds: [
      { title: "Patient portals and apps", body: "Booking, records, payments and messaging in one place." },
      { title: "Telehealth", body: "Video consultations tied to the patient record and e-prescribing." },
      { title: "Clinical workflow automation", body: "Referrals, discharge and approvals that move without chasing." },
      { title: "Health-data platforms", body: "Clean, governed data for reporting, research and AI." },
      { title: "Remote monitoring", body: "Device readings, thresholds and alerts for the care team." },
      { title: "Claims and billing automation", body: "Document extraction and checks before a claim is submitted." },
    ],
    services: [
      { id: "mobile-apps", label: "Mobile App Development", why: "Patient and clinician apps for iOS and Android" },
      { id: "cybersecurity", label: "Cybersecurity & Digital Trust", why: "Access control, encryption and testing for health records" },
      { id: "enterprise-integrations", label: "Enterprise Integrations", why: "Connecting hospital, lab and billing systems" },
    ],
    solutions: [
      { id: "data-integration-connectivity", label: "Data Integration & Connectivity", why: "One patient record from many sources" },
      { id: "operational-performance-analytics", label: "Operational Performance Analytics", why: "Bed, theatre and waiting-time visibility" },
      { id: "ai-ready-data-architecture", label: "AI-Ready Data Architecture", why: "Governed data that AI tools can safely use" },
    ],
    standards: [
      { name: "HL7 FHIR", note: "Exchanging health records" },
      { name: "DICOM", note: "Medical imaging" },
      { name: "ABDM", note: "India's digital health ecosystem" },
      { name: "HIPAA", note: "US health privacy" },
      { name: "DPDP Act", note: "Indian personal data law" },
    ],
    faqs: [
      { q: "Can you work with our existing hospital system?", a: "Usually, yes. If it offers an API, HL7 or FHIR messages, or a database export, we can integrate with it. We check this first, before you commit to a build." },
      { q: "How do you use AI around clinical decisions?", a: "AI drafts, sorts and flags. A clinician reviews and decides. We design that approval step into the workflow and keep a record of it." },
      { q: "Where is patient data stored?", a: "In the cloud region or on-premise environment you choose. We agree data location, encryption and access rules before development starts." },
    ],
  },

  fintech: {
    metaTitle: "Fintech & Banking Software Development | Godigitify",
    metaDescription:
      "Digital banking, payments, KYC automation and AI fraud analytics for banks, NBFCs, insurers and fintech companies.",
    headline: "Financial products people trust with their money",
    lede: "We build banking, payment and lending products where the controls are part of the product: identity, risk checks and audit trails, all behind an experience customers finish.",
    stages: [
      { name: "Onboard", title: "A customer opens an account", body: "Document capture, identity checks and consent in one flow, with exceptions sent to a reviewer instead of rejected." },
      { name: "Pay", title: "A payment goes through", body: "Cards, UPI and bank transfers behind one interface, with safe retries so nobody is charged twice." },
      { name: "Check", title: "Risk is scored on the way", body: "Rules and models assess each transaction and explain why one was held, so analysts can act on it." },
      { name: "Settle", title: "The books agree", body: "Ledger entries, reconciliation and reports produced from the same events, ready for audit." },
    ],
    problemsTitle: "Where financial teams get stuck",
    problems: [
      { problem: "Customers abandon long onboarding forms", answer: "Short, resumable KYC with automatic document reading" },
      { problem: "Fraud rules block good customers", answer: "Risk scoring that combines rules with behaviour and shows its reasons" },
      { problem: "Core banking changes take months", answer: "An API layer around the core, so new products ship without touching it" },
      { problem: "Reconciliation still happens in spreadsheets", answer: "Automated matching, with only the exceptions left for people" },
    ],
    builds: [
      { title: "Digital banking apps", body: "Accounts, transfers, cards and support for retail and business users." },
      { title: "Payment platforms", body: "Collections, payouts and gateway orchestration." },
      { title: "KYC and onboarding", body: "Identity, document checks and case management." },
      { title: "Fraud and risk analytics", body: "Real-time scoring with an analyst review queue." },
      { title: "Lending workflows", body: "Application, underwriting support, disbursal and collections." },
      { title: "Regulatory reporting", body: "Traceable figures from source transaction to submitted report." },
    ],
    services: [
      { id: "ai-agentic-solutions", label: "AI & Agentic Solutions", why: "Fraud triage and document review with human approval" },
      { id: "cybersecurity", label: "Cybersecurity & Digital Trust", why: "Threat modelling, testing and secure delivery" },
      { id: "custom-software", label: "Custom Software Engineering", why: "Ledgers, payment services and API layers" },
    ],
    solutions: [
      { id: "real-time-data-dashboards", label: "Real-Time Data Dashboards", why: "Live view of payments, failures and risk" },
      { id: "predictive-advanced-analytics", label: "Predictive & Advanced Analytics", why: "Credit, churn and fraud models" },
      { id: "executive-mis-dashboards", label: "Executive & MIS Dashboards", why: "Board and regulator-ready numbers" },
    ],
    standards: [
      { name: "PCI DSS", note: "Card data security" },
      { name: "UPI", note: "Indian instant payments" },
      { name: "ISO 20022", note: "Payment messaging" },
      { name: "RBI guidelines", note: "Digital lending and data storage" },
      { name: "ISO 27001", note: "Information security management" },
    ],
    faqs: [
      { q: "Can you build around our core banking system?", a: "Yes. We normally add an API and event layer around the core, so customer-facing products can change quickly while the core stays stable." },
      { q: "Who is responsible for compliance?", a: "You remain the regulated entity. We build the controls, evidence and documentation your compliance team and auditors ask for, and work with them during design." },
      { q: "Can we start with one product?", a: "Yes. Onboarding or reconciliation is a common first project because the scope is clear and the effect is easy to measure." },
    ],
  },

  retail: {
    metaTitle: "Retail & E-commerce Development | Godigitify",
    metaDescription:
      "Headless storefronts, personalisation, order management and inventory integrations for retail, D2C and marketplace brands.",
    headline: "One shop, wherever your customer happens to be",
    lede: "We build storefronts, order systems and customer data platforms that share the same stock, prices and history across web, app, marketplace and store.",
    stages: [
      { name: "Discover", title: "The right product shows up", body: "Fast pages, useful search and recommendations based on what is actually in stock." },
      { name: "Buy", title: "Checkout stays out of the way", body: "Saved details, local payment methods and clear delivery dates, online or at the counter." },
      { name: "Fulfil", title: "The order finds its stock", body: "Orders route to the warehouse or store best placed to ship them, and inventory updates everywhere." },
      { name: "Deliver", title: "The parcel lands and the customer returns", body: "Live tracking, simple returns and follow-up that reflects what they bought." },
    ],
    problemsTitle: "Where retailers leak sales",
    problems: [
      { problem: "Slow pages lose shoppers on mobile", answer: "A headless storefront built and measured for speed" },
      { problem: "The website sells what the store just sold out of", answer: "One inventory service every channel reads from" },
      { problem: "Every customer sees the same homepage", answer: "Recommendations driven by behaviour and purchase history" },
      { problem: "Returns are handled by email", answer: "Self-service returns connected to stock and refunds" },
    ],
    builds: [
      { title: "Headless storefronts", body: "Fast, search-friendly shops your team can edit." },
      { title: "Shopping apps", body: "Loyalty, wishlists and push offers on iOS and Android." },
      { title: "Order management", body: "Routing, split shipments and returns in one system." },
      { title: "Personalisation", body: "Recommendations, search ranking and segments." },
      { title: "Inventory integrations", body: "ERP, POS, marketplace and warehouse in step." },
      { title: "Customer data platform", body: "One profile across channels, with consent respected." },
    ],
    services: [
      { id: "web-digital", label: "Web & Digital Experience Engineering", why: "Storefronts built for speed and search" },
      { id: "enterprise-integrations", label: "Enterprise Integrations", why: "ERP, POS and marketplace connections" },
      { id: "ui-ux-design", label: "UI/UX & Experience Design", why: "Browse, basket and checkout journeys that get tested" },
    ],
    solutions: [
      { id: "customer-analytics", label: "Customer Analytics", why: "Segments, lifetime value and repeat purchase" },
      { id: "marketing-campaign-analytics", label: "Marketing & Campaign Analytics", why: "Which spend produced which orders" },
      { id: "predictive-advanced-analytics", label: "Predictive & Advanced Analytics", why: "Demand forecasts for buying and replenishment" },
    ],
    standards: [
      { name: "PCI DSS", note: "Card data security" },
      { name: "ONDC", note: "India's open commerce network" },
      { name: "Core Web Vitals", note: "Page speed and stability" },
      { name: "WCAG 2.2", note: "Accessible shopping" },
      { name: "GS1", note: "Product identifiers and barcodes" },
    ],
    faqs: [
      { q: "Do we have to leave Shopify, Magento or WooCommerce?", a: "No. We can improve what you have, or put a faster storefront in front of it and keep the platform for orders and catalogue." },
      { q: "Will a new site hurt our search rankings?", a: "It can if the move is careless. We map every existing URL, set up redirects and compare rankings and crawl data before and after launch." },
      { q: "Can you connect our physical stores?", a: "Yes, if the POS offers an API or a regular export. Shared stock and click-and-collect are usually the first two features." },
    ],
  },

  logistics: {
    metaTitle: "Logistics & Supply Chain Software | Godigitify",
    metaDescription:
      "Route optimisation, shipment tracking, driver apps and ERP/WMS integrations for logistics, transport and supply chain operators.",
    headline: "Know where every shipment is, and what happens next",
    lede: "We build dispatch, tracking and warehouse systems that give planners, drivers and customers the same live picture from loading bay to doorstep.",
    stages: [
      { name: "Load", title: "The right goods leave the dock", body: "Pick lists, barcode scans and load plans that catch a wrong pallet before the doors close." },
      { name: "Route", title: "The route fits the day", body: "Plans that account for time windows, vehicle capacity and traffic, and adjust when something changes." },
      { name: "Track", title: "Control sees it live", body: "Vehicle location, temperature and delays on one map, with alerts for the shipments that need a person." },
      { name: "Deliver", title: "Delivery closes the loop", body: "Photo, signature and timestamp captured in the driver app, and the invoice triggered straight away." },
    ],
    problemsTitle: "Where operations lose hours",
    problems: [
      { problem: "Customers call to ask where their order is", answer: "Tracking links and proactive delay messages" },
      { problem: "Routes are planned from memory", answer: "Optimisation your planners can review and override" },
      { problem: "Proof of delivery is on paper", answer: "A driver app that works without signal and syncs later" },
      { problem: "ERP, WMS and carrier portals disagree", answer: "Event-based integration with one shipment status" },
    ],
    builds: [
      { title: "Route optimisation", body: "Daily planning and live re-routing for your fleet." },
      { title: "Shipment tracking", body: "Customer-facing links and an operations control view." },
      { title: "Driver apps", body: "Jobs, navigation, scans and proof of delivery, offline first." },
      { title: "Warehouse systems", body: "Receiving, put-away, picking and dispatch." },
      { title: "ERP and carrier integrations", body: "Orders, labels, rates and status in step." },
      { title: "Document automation", body: "Invoices, e-way bills and customs papers read and checked." },
    ],
    services: [
      { id: "intelligent-process-automation", label: "Intelligent Process Automation", why: "Shipping documents processed without retyping" },
      { id: "mobile-apps", label: "Mobile App Development", why: "Driver and warehouse apps that work offline" },
      { id: "custom-software", label: "Custom Software Engineering", why: "Dispatch and planning built around your operation" },
    ],
    solutions: [
      { id: "real-time-data-dashboards", label: "Real-Time Data Dashboards", why: "Live fleet, dock and delay boards" },
      { id: "operational-performance-analytics", label: "Operational Performance Analytics", why: "Cost per drop, fill rate and on-time delivery" },
      { id: "data-engineering-pipelines", label: "Data Engineering & Pipelines", why: "Telematics and scan events at volume" },
    ],
    standards: [
      { name: "GS1", note: "Barcodes and shipment identifiers" },
      { name: "EDI X12 / EDIFACT", note: "Trading partner messages" },
      { name: "GST e-way bill", note: "Goods movement in India" },
      { name: "MQTT", note: "Vehicle and sensor data" },
    ],
    faqs: [
      { q: "Will the driver app work without a signal?", a: "Yes. Jobs, scans, photos and signatures are saved on the phone and sent when the connection returns." },
      { q: "Can you use the trackers already in our vehicles?", a: "In most cases. If your telematics provider has an API or data feed, we read from it and you keep the hardware." },
      { q: "Do we need to replace our ERP?", a: "No. We connect to it. The ERP stays the system of record, and the new tools handle the moving parts around it." },
    ],
  },

  education: {
    metaTitle: "EdTech & Education Software Development | Godigitify",
    metaDescription:
      "Learning management systems, AI-assisted tutoring, assessments and student portals for schools, universities and EdTech companies.",
    headline: "Learning platforms that students come back to",
    lede: "We build learning, assessment and administration systems that hold up on admissions day, work on a basic phone and give teachers more time to teach.",
    stages: [
      { name: "Enrol", title: "Joining takes one sitting", body: "Applications, documents, fees and timetables handled online, on whatever device the family has." },
      { name: "Learn", title: "Lessons fit the learner", body: "Live and recorded classes, practice and discussion, usable on slow connections." },
      { name: "Assess", title: "Marking gets lighter", body: "Question banks, timed exams and AI-assisted feedback that a teacher approves before students see it." },
      { name: "Progress", title: "Everyone sees how it is going", body: "Clear progress for students and parents, and early signals for teachers when someone is slipping." },
    ],
    problemsTitle: "What gets in the way of teaching",
    problems: [
      { problem: "Learners drop off after the first weeks", answer: "Shorter lessons, reminders and early-warning signals" },
      { problem: "Teachers spend weekends marking", answer: "Automatic marking for objective work and drafted feedback for the rest" },
      { problem: "Admissions and exams overload the site", answer: "Cloud infrastructure load-tested for peak days" },
      { problem: "Fees, attendance and results live in separate tools", answer: "One student record behind every portal" },
    ],
    builds: [
      { title: "Learning management systems", body: "Courses, cohorts, live classes and content." },
      { title: "AI tutors", body: "Practice and explanations grounded in your own material." },
      { title: "Assessment platforms", body: "Question banks, exams, marking and analysis." },
      { title: "Student and parent portals", body: "Attendance, fees, results and messages." },
      { title: "Admissions and administration", body: "Applications, documents, timetables and staff tasks." },
      { title: "Course marketplaces", body: "Subscriptions, certificates and instructor tools." },
    ],
    services: [
      { id: "product-saas", label: "SaaS & Product Engineering", why: "Multi-campus and multi-tenant learning products" },
      { id: "ui-ux-design", label: "UI/UX & Experience Design", why: "Interfaces tested with learners and teachers" },
      { id: "ai-agentic-solutions", label: "AI & Agentic Solutions", why: "Tutoring and feedback with teacher oversight" },
    ],
    solutions: [
      { id: "customer-analytics", label: "Customer Analytics", why: "Engagement and drop-off, applied to learners" },
      { id: "business-intelligence-reporting", label: "Business Intelligence & Reporting", why: "Enrolment, attendance and outcome reports" },
      { id: "data-visualization-insights", label: "Data Visualization & Insights", why: "Progress views teachers can read at a glance" },
    ],
    standards: [
      { name: "SCORM / xAPI", note: "Portable course content" },
      { name: "LTI", note: "Connecting learning tools" },
      { name: "WCAG 2.2", note: "Accessible learning" },
      { name: "DPDP Act", note: "Children's data in India" },
      { name: "FERPA", note: "US student records" },
    ],
    faqs: [
      { q: "Can we keep Moodle or Google Classroom?", a: "Yes. We can extend either one, or connect new tools through LTI and APIs so teachers keep the system they know." },
      { q: "Will AI replace marking by teachers?", a: "No. It marks objective questions and drafts feedback on written work. A teacher reviews that feedback before it is released." },
      { q: "How do you protect children's data?", a: "We collect only what the course needs, build parental consent into sign-up and separate access by role. Your data policy sets the rules." },
    ],
  },

  manufacturing: {
    metaTitle: "Manufacturing Software, IoT & Predictive AI | Godigitify",
    metaDescription:
      "Machine dashboards, predictive maintenance, production planning and ERP integration for manufacturers and industrial companies.",
    headline: "See the line clearly enough to fix it early",
    lede: "We connect machines, planning and maintenance so your team can see what is running, what is drifting and what to do about it before the shift is lost.",
    stages: [
      { name: "Plan", title: "The plan reflects the floor", body: "Orders, materials and machine capacity in one schedule that updates when any of them changes." },
      { name: "Run", title: "The line reports itself", body: "Counts, cycle times and stops collected from machines instead of clipboards." },
      { name: "Monitor", title: "Drift shows up early", body: "Vibration, temperature and current compared with normal behaviour, with an alert that says which part to check." },
      { name: "Maintain", title: "Maintenance happens on your terms", body: "Work orders, spares and history linked, so repairs land in planned downtime." },
    ],
    problemsTitle: "Where output goes missing",
    problems: [
      { problem: "Machines stop without warning", answer: "Condition monitoring and models trained on your own history" },
      { problem: "Production data arrives the next morning", answer: "Live machine data on the floor and in the office" },
      { problem: "Schedules break as soon as an order changes", answer: "Planning tools that re-sequence and show the trade-off" },
      { problem: "Quality issues surface at the customer", answer: "In-line checks and traceability by batch" },
    ],
    builds: [
      { title: "Machine dashboards", body: "OEE, stops and cycle times by line and shift." },
      { title: "Predictive maintenance", body: "Early signals, ranked by the cost of a failure." },
      { title: "Production planning", body: "Scheduling against real capacity and materials." },
      { title: "Visual quality inspection", body: "Camera checks with a person reviewing the doubtful ones." },
      { title: "Traceability", body: "Material, machine and operator history for each batch." },
      { title: "ERP and shop-floor integration", body: "Orders down to machines, results back to finance." },
    ],
    services: [
      { id: "data-analytics", label: "Data Engineering & Analytics", why: "Sensor data collected, cleaned and stored" },
      { id: "cloud-modernization", label: "Cloud & Application Modernization", why: "Moving ageing plant systems without stopping them" },
      { id: "ai-agentic-solutions", label: "AI & Agentic Solutions", why: "Failure prediction and visual inspection" },
    ],
    solutions: [
      { id: "predictive-advanced-analytics", label: "Predictive & Advanced Analytics", why: "Remaining-life and demand models" },
      { id: "real-time-data-dashboards", label: "Real-Time Data Dashboards", why: "Andon boards and line status" },
      { id: "operational-performance-analytics", label: "Operational Performance Analytics", why: "OEE, scrap and downtime causes" },
    ],
    standards: [
      { name: "OPC UA", note: "Reading data from machines" },
      { name: "MQTT", note: "Lightweight sensor messaging" },
      { name: "ISA-95", note: "Linking ERP to the shop floor" },
      { name: "IEC 62443", note: "Industrial system security" },
    ],
    faqs: [
      { q: "Our machines are old. Can they still be connected?", a: "Often, yes. Where a controller has no data port, external current, vibration or temperature sensors can give a useful signal without modifying the machine." },
      { q: "How much history does predictive maintenance need?", a: "It depends on how often the part fails. We review your records first, and may recommend simple threshold alerts while better data builds up." },
      { q: "Will this put the production network at risk?", a: "We design data collection to be read-only and separated from machine control, and agree the network design with your plant and IT teams." },
    ],
  },

  "real-estate": {
    metaTitle: "Real Estate & PropTech Software Development | Godigitify",
    metaDescription:
      "Property portals, CRM and lead automation, digital agreements and tenant apps for developers, brokers and property managers.",
    headline: "From first enquiry to front door key",
    lede: "We build portals, sales tools and resident apps that carry a buyer or tenant through one connected journey, and give your team a clear view of every unit.",
    stages: [
      { name: "List", title: "The property is easy to find", body: "Accurate listings with photos, plans and availability, published once and shown everywhere." },
      { name: "Visit", title: "A visit is booked, not negotiated", body: "Virtual tours, self-service viewings and leads assigned to the right agent straight away." },
      { name: "Sign", title: "Paperwork stops being the slow part", body: "Applications, agreements, e-signatures and payments tracked in one place." },
      { name: "Live in", title: "Moving in is the start", body: "Rent, maintenance, visitors and notices in an app residents use." },
    ],
    problemsTitle: "Where deals slow down",
    problems: [
      { problem: "Leads wait hours for a reply", answer: "Instant response, qualification and routing to an agent" },
      { problem: "Listings show units that are already sold", answer: "One inventory that updates every portal" },
      { problem: "Agreements are chased over email", answer: "Digital documents with status anyone can check" },
      { problem: "Maintenance requests disappear", answer: "Tickets with photos, owners and deadlines" },
    ],
    builds: [
      { title: "Property portals", body: "Search, maps, comparison and enquiries." },
      { title: "CRM and lead automation", body: "Capture, scoring, follow-up and channel-partner tracking." },
      { title: "Virtual tours", body: "3D walkthroughs and floor plans in the browser." },
      { title: "Digital agreements", body: "Documents, e-signature and payment schedules." },
      { title: "Tenant and resident apps", body: "Rent, requests, visitors and notices." },
      { title: "Facility management", body: "Assets, vendors, inspections and cost by building." },
    ],
    services: [
      { id: "web-digital", label: "Web & Digital Experience Engineering", why: "Portals and project sites with interactive tours" },
      { id: "intelligent-process-automation", label: "Intelligent Process Automation", why: "Lead routing and document handling" },
      { id: "mobile-apps", label: "Mobile App Development", why: "Resident, agent and facility apps" },
    ],
    solutions: [
      { id: "marketing-campaign-analytics", label: "Marketing & Campaign Analytics", why: "Cost per site visit and booking by source" },
      { id: "executive-mis-dashboards", label: "Executive & MIS Dashboards", why: "Inventory, collections and occupancy" },
      { id: "business-intelligence-reporting", label: "Business Intelligence & Reporting", why: "Sales and portfolio reports without spreadsheets" },
    ],
    standards: [
      { name: "RERA", note: "Project disclosure in India" },
      { name: "Aadhaar eSign", note: "Electronic signatures in India" },
      { name: "RESO Web API", note: "US listing data exchange" },
      { name: "DPDP Act", note: "Buyer and tenant data" },
    ],
    faqs: [
      { q: "Can listings sync with the portals we already use?", a: "Where the portal offers a feed or partner API, yes. We confirm access with each portal before including it in the plan." },
      { q: "We already have a CRM. Do we need another?", a: "Usually not. We connect lead capture, routing and reporting to the CRM your agents already know." },
      { q: "Can one app serve several projects or buildings?", a: "Yes. We build it with separate buildings, roles and branding from the start, so adding a new one is configuration." },
    ],
  },

  hospitality: {
    metaTitle: "Hospitality & Travel Software Development | Godigitify",
    metaDescription:
      "Booking engines, guest apps, property integrations and revenue analytics for hotels, restaurants, resorts and travel companies.",
    headline: "Give guests less to do and more to enjoy",
    lede: "We build booking, guest and operations systems that share one view of the guest, so staff can spend their time on people instead of screens.",
    stages: [
      { name: "Book", title: "Booking direct is the easy option", body: "Live rates, clear policies and quick payment on your own site, in step with every other channel." },
      { name: "Arrive", title: "Arrival has no queue", body: "Travel updates, pre-arrival forms and mobile check-in finished before the guest reaches the desk." },
      { name: "Stay", title: "Requests reach the right person", body: "Room service, housekeeping and concierge in one app, routed to staff and tracked until done." },
      { name: "Return", title: "The next trip starts here", body: "Preferences remembered, feedback answered and pricing informed by real demand." },
    ],
    problemsTitle: "Where hospitality teams lose margin",
    problems: [
      { problem: "Commission takes a share of every booking", answer: "A direct booking journey worth choosing" },
      { problem: "Double bookings between channels", answer: "Availability and rates synced from one source" },
      { problem: "Guest requests are passed on by phone", answer: "Digital requests with an owner and a timer" },
      { problem: "Prices change by instinct", answer: "Demand forecasts your revenue manager can adjust" },
    ],
    builds: [
      { title: "Booking engines", body: "Rooms, tables, tours and packages, in several currencies." },
      { title: "Guest apps", body: "Check-in, digital key, requests and local tips." },
      { title: "Property and channel integrations", body: "PMS, POS, channel manager and payments connected." },
      { title: "Restaurant systems", body: "Reservations, ordering, kitchen and loyalty." },
      { title: "Revenue analytics", body: "Occupancy, rate and demand by segment." },
      { title: "Staff operations", body: "Housekeeping, maintenance and shift handover." },
    ],
    services: [
      { id: "mobile-apps", label: "Mobile App Development", why: "Guest and staff apps" },
      { id: "web-digital", label: "Web & Digital Experience Engineering", why: "Direct booking sites that load fast abroad" },
      { id: "enterprise-integrations", label: "Enterprise Integrations", why: "PMS, POS and channel manager connections" },
    ],
    solutions: [
      { id: "predictive-advanced-analytics", label: "Predictive & Advanced Analytics", why: "Demand and price forecasting" },
      { id: "customer-analytics", label: "Customer Analytics", why: "Guest preferences and repeat stays" },
      { id: "real-time-data-dashboards", label: "Real-Time Data Dashboards", why: "Occupancy and service levels as they change" },
    ],
    standards: [
      { name: "PCI DSS", note: "Card data security" },
      { name: "OpenTravel", note: "Travel booking messages" },
      { name: "NDC", note: "Airline retailing" },
      { name: "GDPR", note: "European guest data" },
      { name: "WCAG 2.2", note: "Accessible booking" },
    ],
    faqs: [
      { q: "Can you integrate with our property management system?", a: "Most current systems offer an API or partner programme. We confirm access and any vendor fees before you commit to a build." },
      { q: "Do guests have to download an app?", a: "No. Check-in and requests can run in the browser from a link or QR code. An app makes sense when guests return often." },
      { q: "Can you roll out one property first?", a: "Yes, and we recommend it. One property proves the integrations and staff workflow before the rest of the group follows." },
    ],
  },
};
