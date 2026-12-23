/**
 * Everything shown on /our-work. To add a project, add an entry to PROJECTS;
 * to give one a real preview, drop the screenshot in public/images/work and set `image`.
 */
export type WorkFilter = "education" | "software" | "real-estate" | "events";

export const WORK_FILTERS: { key: WorkFilter | "all"; label: string }[] = [
  { key: "all", label: "All work" },
  { key: "education", label: "Education" },
  { key: "software", label: "Software platforms" },
  { key: "real-estate", label: "Real estate" },
  { key: "events", label: "Events" },
];

export interface Project {
  slug: string;
  name: string;
  /** what was built, in two or three words */
  kind: string;
  tags: WorkFilter[];
  /** industry pages this project belongs on, by slug; leave it out if it was not made for one sector */
  industries?: string[];
  summary: string;
  /** things a visitor can find in it */
  includes?: string[];
  url?: string;
  /** without one, a branded title card is drawn */
  image?: string;
  quote?: { text: string; name: string; role: string };
}

export const PROJECTS: Project[] = [
  {
    slug: "sviet",
    name: "SVIET",
    kind: "Institution website",
    tags: ["education"],
    industries: ["education"],
    summary:
      "The website of Swami Vivekanand Group of Institutes in Banur, Punjab. Applicants, current students and faculty each get a clear way in to the same site.",
    includes: ["Programmes and admissions", "Placements and recruiters", "A page for every campus event", "Research and industry partnerships"],
    url: "https://www.sviet.ac.in",
    image: "/images/work/sviet.webp",
    quote: {
      text: "The front end and the back end were both quite technical. They built the lot.",
      name: "Mr. Vishal Garg",
      role: "Director Secretarial and Administration, SVIET",
    },
  },
  {
    slug: "educare-abroad",
    name: "Educare Abroad",
    kind: "Study abroad website",
    tags: ["education"],
    industries: ["education"],
    summary: "A website for a study abroad consultancy, taking a student from first question to booked appointment.",
    includes: ["Appointment booking", "Counselling, admission and visa services", "Language switcher", "Blog and job listings"],
    url: "https://www.educareabroad.com",
    image: "/images/work/educare.webp",
  },
  {
    slug: "salci",
    name: "SALCI",
    kind: "AI school platform",
    tags: ["education", "software"],
    industries: ["education"],
    summary: "An AI school ERP where school leaders, teachers, students and parents work from the same learning data.",
    includes: ["Test creation and AI-assisted grading", "Performance analytics by class and student", "A separate view for each kind of user", "Apps for iOS and Android"],
    url: "https://www.salci.ai",
    image: "/images/work/salci.webp",
  },
  {
    slug: "alliance-international-school",
    name: "Alliance International School",
    kind: "School website",
    tags: ["education"],
    industries: ["education"],
    summary: "The website of a CBSE school in Banur, Punjab, made for parents choosing a school and families already in it.",
    includes: ["Admission enquiry on the home page", "Campus and facilities tour", "Sample papers, solutions and syllabus", "News, gallery and job applications"],
    url: "https://www.ais.ac.in",
    image: "/images/work/alliance.webp",
  },
  {
    slug: "techlearns",
    name: "Techlearns",
    kind: "Learning platform website",
    tags: ["education"],
    industries: ["education"],
    summary: "The home of Corporate Experience Learning, a set of tech programmes taught the way engineering teams work.",
    includes: ["A page for every programme", "Online application form", "AI assistant for course questions", "Skill Passport and blog"],
    url: "https://www.techlearns.in",
    image: "/images/work/techlearns.webp",
  },
  {
    slug: "lms",
    name: "LMS",
    kind: "Learning management system",
    tags: ["education", "software"],
    industries: ["education"],
    summary: "A learning management system that keeps courses, learners and their progress in one place.",
  },
  {
    slug: "hrms",
    name: "HRMS",
    kind: "HR management system",
    tags: ["software"],
    summary: "A human resource management system that brings day-to-day people operations into one place.",
  },
  {
    slug: "future-education",
    name: "Future Education",
    kind: "Education project",
    tags: ["education"],
    industries: ["education"],
    summary: "A digital project for Future Education, built for the education sector.",
  },
];

export const TEDX = {
  name: "TEDx SVIET",
  date: "23 August 2025",
  venue: "SVIET Campus, Banur, Punjab",
  theme: "The Power of One",
  summary: "An independently organised TEDx event that brought a day of talks to students on campus.",
  image: "/images/work/tedx-sviet.webp",
  url: "https://www.sviet.ac.in/events/tedx-sviet",
};
