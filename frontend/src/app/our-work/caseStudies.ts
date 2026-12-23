/**
 * The long version of each project, shown on /our-work/[slug]. Keys match PROJECTS[].slug.
 * Everything here can be checked on the live site; add results only when the client has confirmed them.
 */
export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface CaseStudy {
  /** hero background, taken from the client's own palette; must be dark enough for white text */
  color: string;
  headline: string;
  intro: string;
  facts: [string, string][];
  audienceTitle: string;
  audiences: { who: string; need: string }[];
  /** only for projects we can show */
  features: { title: string; text: string; points: string[]; screen: Screen }[];
  phone?: { title: string; text: string; screen: Screen };
  stepsTitle?: string;
  steps?: { title: string; text: string }[];
  insideTitle?: string;
  inside?: string[];
  /** longer client quote than the one on /our-work */
  quote?: string;
  metaTitle: string;
  metaDescription: string;
  /** true until we have real screens and details: the page stays out of search engines */
  draft?: boolean;
}

const screen = (name: string, width: number, height: number, alt: string): Screen => ({
  src: `/images/work/screens/${name}.webp`,
  width,
  height,
  alt,
});

export const CASE_STUDIES: Record<string, CaseStudy> = {
  sviet: {
    color: "#14213D",
    headline: "One college website, with a clear way in for everyone",
    intro:
      "Swami Vivekanand Group of Institutes runs many programmes on one campus in Banur, Punjab. Its website has to serve a school leaver comparing courses and a recruiter checking placements, without making either of them hunt.",
    facts: [
      ["Client", "Swami Vivekanand Group of Institutes"],
      ["Sector", "Higher education"],
      ["Location", "Banur, Punjab"],
      ["Our work", "Front end and back end"],
    ],
    audienceTitle: "Three groups, three starting points",
    audiences: [
      { who: "Prospective students", need: "Programmes, admissions, placements and a quick way to call or message the college." },
      { who: "Current students", need: "Campus life, events, international options and the login to the college ERP." },
      { who: "Faculty and researchers", need: "Research projects, publications, patents and industry partnerships." },
    ],
    features: [
      {
        title: "Admissions that start with one button",
        text: "The admissions page opens with a short promise and an Apply Now button. The helpline number and WhatsApp stay at the top of every page, so a question never has to wait for a form.",
        points: ["Apply Now leads to the admissions portal", "Toll-free number in the top bar", "WhatsApp button that follows the page"],
        screen: screen("sviet-admissions", 1280, 800, "SVIET admissions page with an Apply Now button"),
      },
      {
        title: "Every event gets its own page",
        text: "Hackathons, cultural fests, conclaves and TEDx SVIET all live in one events section. Each has a page of its own that can be shared on its own link.",
        points: ["Browser for national events on the home page", "Separate pages for each event", "Photo gallery alongside"],
        screen: screen("sviet-events", 1280, 800, "SVIET events page with a collage of campus events"),
      },
      {
        title: "Research, sorted so people can use it",
        text: "Publications, patents and books each have their own route in. Research projects can be filtered by category, which helps a visitor who knows the field but not the project.",
        points: ["Publications, patents and books listed separately", "Projects filtered by category", "Industry partnerships shown on the home page"],
        screen: screen("sviet-research", 1280, 800, "SVIET research page listing publications, patents and books"),
      },
    ],
    phone: {
      title: "Built for the phone in a student's hand",
      text: "On a small screen the menu folds away and the content drops into one column. The admission banner stays first, and the WhatsApp button stays within reach of a thumb.",
      screen: screen("sviet-phone", 692, 1498, "SVIET home page on a phone"),
    },
    insideTitle: "What the site covers",
    inside: ["About", "Programmes", "Placements", "Admissions", "Our initiatives", "International", "Campus life", "Research", "Cultural and events", "Gallery", "Contact", "ERP login"],
    quote:
      "The front end and the back end were both quite technical. They built the lot. We looked at a few different parties. Godigitify was our preferred choice, and we're really happy.",
    metaTitle: "SVIET Website Case Study | Godigitify",
    metaDescription: "How the SVIET website serves applicants, students and faculty: admissions, a page for every event, filterable research and a phone-first layout.",
  },

  "educare-abroad": {
    color: "#2B3480",
    headline: "From first question to booked appointment",
    intro:
      "Educare Abroad helps students apply to universities in Europe. Choosing a country, a course and a visa route is a lot to take in, so the site keeps one next step in view: book an appointment.",
    facts: [
      ["Client", "Educare Abroad"],
      ["Sector", "Study abroad consultancy"],
      ["Offices", "Dhaka, Rajshahi and Berlin"],
      ["Our work", "Website"],
    ],
    audienceTitle: "Who it helps",
    audiences: [
      { who: "Students", need: "What the consultancy does, which services apply to them and how to book a session." },
      { who: "Parents", need: "Real offices, phone numbers and people behind the advice." },
      { who: "Job seekers", need: "A jobs page for people who want to work with the consultancy." },
    ],
    features: [
      {
        title: "Services set out one by one",
        text: "Counselling, admission support, scholarship guidance, visa and flight assistance each get their own entry. A student can see where they are in the process and what help comes next.",
        points: ["All services on one page", "Book Appointment button in the header of every page", "Language switcher next to the menu"],
        screen: screen("educare-services", 1280, 730, "Educare Abroad services page"),
      },
      {
        title: "Easy to reach, wherever the student is",
        text: "The contact page puts the message form next to phone, email and branch addresses. Someone in a hurry can call. Someone who prefers to write can do that instead.",
        points: ["Message form for general enquiries", "Branch addresses listed in full", "Phone and email at the top of each page"],
        screen: screen("educare-contact", 1280, 730, "Educare Abroad contact page with a form and office addresses"),
      },
    ],
    phone: {
      title: "The appointment button never leaves",
      text: "On a phone, the header keeps just three things: the logo, the Appointment button and the menu. Phone and email sit above them, one tap away.",
      screen: screen("educare-phone", 692, 1498, "Educare Abroad contact page on a phone"),
    },
    stepsTitle: "The journey the site explains",
    steps: [
      { title: "Set the goal", text: "Talk through what the student wants to study and where." },
      { title: "Choose a programme", text: "Match the goal to a course and a university." },
      { title: "Apply", text: "Prepare and send the application." },
      { title: "Visa and travel", text: "Get the paperwork and the flight sorted." },
    ],
    insideTitle: "What the site covers",
    inside: ["About us", "Our services", "Appointment booking", "Blog", "Jobs", "Contact us", "Site search", "Mailing list"],
    metaTitle: "Educare Abroad Website Case Study | Godigitify",
    metaDescription: "A study abroad consultancy website that takes students from first question to booked appointment, with clear services, office details and a language switcher.",
  },

  salci: {
    color: "#1F3F4F",
    headline: "One school platform, four points of view",
    intro:
      "SALCI is an AI school ERP. School leaders, teachers, students and parents all work from the same learning data, but each of them needs to see something different in it.",
    facts: [
      ["Client", "SALCI Innovations LLP"],
      ["Sector", "School software"],
      ["Works with", "CBSE schools, NEP 2020 framework"],
      ["Available on", "Web, iOS and Android"],
    ],
    audienceTitle: "Same data, different questions",
    audiences: [
      { who: "School leaders", need: "How is the school doing, across classes and campuses?" },
      { who: "Teachers", need: "How do I grade faster and spot who needs help?" },
      { who: "Students", need: "What did I get wrong, and why?" },
      { who: "Parents", need: "How is my child getting on, and where are the gaps?" },
    ],
    features: [
      {
        title: "A whole school on one dashboard",
        text: "The institute view brings academic performance together with admissions, attendance and report cards. Schools with more than one campus can follow all of them in the same place.",
        points: ["Real-time analytics", "Multi-campus dashboard", "Attendance, admissions and report cards"],
        screen: screen("salci-institute", 1280, 800, "SALCI page for school leaders with a dashboard preview"),
      },
      {
        title: "Less time marking, more time teaching",
        text: "Teachers can create tests with AI and have both objective and written answers graded. The results come back as topics to revise, not only as marks.",
        points: ["AI-assisted test creation", "Grading for objective and written answers", "Exam mode with automated proctoring"],
        screen: screen("salci-teachers", 1280, 670, "SALCI page for teachers about AI answer checking"),
      },
      {
        title: "Marks that explain themselves",
        text: "A score tells a student how they did. The student view goes on to show strengths, gaps and the concepts behind each mistake.",
        points: ["Strengths and gaps by concept", "Performance analysis for each student", "Olympiad section"],
        screen: screen("salci-students", 1280, 670, "SALCI page for students about performance analysis"),
      },
    ],
    phone: {
      title: "A clear pitch on a small screen",
      text: "The phone layout leads with what SALCI does in one sentence, then offers two choices: see a demo or get in touch. Login stays in the header for schools already using it.",
      screen: screen("salci-phone", 692, 1498, "SALCI home page on a phone"),
    },
    insideTitle: "What it covers",
    inside: ["Institute", "Teachers", "Students", "Parents", "Olympiad", "HunarSpeaks interviews", "Blog", "About", "Mobile apps"],
    metaTitle: "SALCI AI School Platform Case Study | Godigitify",
    metaDescription: "SALCI is an AI school ERP for leaders, teachers, students and parents, with AI-assisted grading, learning gap analysis and a multi-campus dashboard.",
  },

  "alliance-international-school": {
    color: "#24418F",
    headline: "A school website that answers parents first",
    intro:
      "Alliance International School is a CBSE school in Banur, Punjab. Parents want to know how to apply, what the campus is like and how the school will support their child. The site is arranged around those questions.",
    facts: [
      ["Client", "Alliance International School"],
      ["Sector", "School education, CBSE"],
      ["Location", "Banur, Punjab"],
      ["Our work", "Website"],
    ],
    audienceTitle: "Before admission, and long after",
    audiences: [
      { who: "Parents choosing a school", need: "Admission steps, campus, facilities and someone to talk to." },
      { who: "Families already enrolled", need: "Study resources, news, photos and the myAIS app." },
      { who: "Educators", need: "Open positions and a way to apply." },
    ],
    features: [
      {
        title: "An admission enquiry in six fields",
        text: "The form sits at the top of the admission page, next to the heading. It asks only for what the school needs to reply, including whether the child will be a day scholar or a boarder.",
        points: ["The same enquiry is open on the home page", "Enquire Now tab on every page", "Day scholar or boarding in one tap"],
        screen: screen("alliance-admission", 741, 695, "Alliance International School admission enquiry form"),
      },
      {
        title: "A campus visit before the campus visit",
        text: "The infrastructure page opens on the school building and a video tour, then moves through the campus block by block. A menu lets parents jump straight to the part they care about.",
        points: ["Campus tour video and photo gallery", "Kindergarten, academic, sports, arts and health blocks", "Transport and infirmary covered too"],
        screen: screen("alliance-campus", 1280, 530, "Campus tour video and key facts on the Alliance International School website"),
      },
      {
        title: "Study material, free and searchable",
        text: "Sample papers, NCERT solutions and the syllabus are organised by class, from Nursery to Class 12. There is a search box for anyone who knows exactly what they need.",
        points: ["Browse by class", "Search by subject, class or topic", "Compliance documents kept apart in CBSE Corner"],
        screen: screen("alliance-resources", 1280, 800, "Alliance International School academic resources page"),
      },
    ],
    phone: {
      title: "The same campus, one hand",
      text: "Photos fill the width of the phone and headings stay large enough to read at arm's length. The Enquire Now tab stays at the edge of the screen while parents look around.",
      screen: screen("alliance-phone", 692, 1498, "Alliance International School campus page on a phone"),
    },
    insideTitle: "What the site covers",
    inside: ["About", "Life at Alliance", "Admission", "Resources", "Infrastructure", "Gallery", "Educators", "CBSE Corner", "Initiatives", "Blogs", "Jobs", "Contact"],
    metaTitle: "Alliance International School Case Study | Godigitify",
    metaDescription: "A CBSE school website built around parents' questions: a six-field admission enquiry, a block-by-block campus tour and free study resources by class.",
  },

  techlearns: {
    color: "#101F3C",
    headline: "Selling experience, not just another course",
    intro:
      "Techlearns teaches tech through what it calls Corporate Experience Learning: sprints, code reviews and real briefs. The site has to explain an unfamiliar idea quickly, then help each visitor find the right programme.",
    facts: [
      ["Client", "Techlearns"],
      ["Sector", "Tech training"],
      ["Serves", "Chandigarh, Mohali, Panchkula, Zirakpur, Ambala"],
      ["Our work", "Website"],
    ],
    audienceTitle: "What visitors come to find out",
    audiences: [
      { who: "Students", need: "Which programme fits, what they will build and how to apply." },
      { who: "Career changers", need: "Proof that the training leads to skills they can show." },
      { who: "Anyone still deciding", need: "A quick answer, by chat, WhatsApp or enquiry form." },
    ],
    features: [
      {
        title: "Find a programme by typing",
        text: "The programmes page opens with a search box and a list of tracks, so nobody has to scroll through the full catalogue. Each programme then has a page of its own.",
        points: ["Search by skill, technology or title", "More than 20 programme pages", "Application form linked from the header"],
        screen: screen("techlearns-programs", 1280, 602, "Techlearns programmes page with a track search"),
      },
      {
        title: "A page that explains the method",
        text: "Corporate Experience Learning gets its own page, written for someone hearing the phrase for the first time. It says how the learning works before it asks anyone to choose a course.",
        points: ["The method explained in plain steps", "Direct link to programmes", "AI Academic Assistant for follow-up questions"],
        screen: screen("techlearns-cel", 1280, 660, "Techlearns page explaining Corporate Experience Learning"),
      },
      {
        title: "Skills shown, not just listed",
        text: "The Skill Passport is the record a learner leaves with. Its page shows a sample card, so visitors can see what they would be able to share with an employer.",
        points: ["Interactive sample passport", "Certifications and project work in one record", "Three layers of evidence explained"],
        screen: screen("techlearns-passport", 1280, 660, "Techlearns Skill Passport page with a sample passport card"),
      },
    ],
    phone: {
      title: "Help stays close on mobile",
      text: "The phone layout puts the two main routes, programmes and Skill Passport, right under the opening line. Enquiry, WhatsApp and the AI assistant wait at the edge of the screen.",
      screen: screen("techlearns-phone", 692, 1498, "Techlearns home page on a phone"),
    },
    stepsTitle: "The path the site lays out",
    steps: [
      { title: "Enrol", text: "Pick a programme and apply online." },
      { title: "Learn", text: "Cover the concepts and the tools." },
      { title: "Practise", text: "Work on real-world challenges." },
      { title: "Get certified", text: "Add the proof to a Skill Passport." },
      { title: "Get placed", text: "Move on to interviews and work." },
    ],
    insideTitle: "What the site covers",
    inside: ["Programmes", "Corporate Experience Learning", "Skill Passport", "Blog", "About", "Contact", "Application form", "Quick enquiry", "AI Academic Assistant"],
    metaTitle: "Techlearns Website Case Study | Godigitify",
    metaDescription: "How the Techlearns website explains Corporate Experience Learning: programme search, a page for the method, the Skill Passport and an AI assistant.",
  },

  lms: {
    color: "#47216B",
    headline: "Courses, learners and progress in one place",
    intro: "Our learning management system gives teaching teams one place to run courses and gives learners one place to follow them.",
    facts: [
      ["Project", "LMS"],
      ["Type", "Learning management system"],
      ["Sector", "Education"],
    ],
    audienceTitle: "Who an LMS is for",
    audiences: [
      { who: "Learners", need: "What do I study next, and how far have I got?" },
      { who: "Teachers and trainers", need: "Who is keeping up, and who needs a hand?" },
      { who: "Administrators", need: "Which courses are running, and who is in them?" },
    ],
    features: [],
    insideTitle: "What a system like this usually covers",
    inside: ["Courses and lessons", "Learner enrolment", "Assignments", "Quizzes and tests", "Progress tracking", "Certificates", "Reports", "Roles and permissions"],
    metaTitle: "LMS Case Study | Godigitify",
    metaDescription: "A learning management system by Godigitify that keeps courses, learners and progress in one place.",
    draft: true,
  },

  hrms: {
    color: "#0B1F3A",
    headline: "Everyday people operations, in one system",
    intro: "Our human resource management system brings the daily work of an HR team together, so records and requests do not live in separate files.",
    facts: [
      ["Project", "HRMS"],
      ["Type", "HR management system"],
      ["Sector", "Business software"],
    ],
    audienceTitle: "Who an HRMS is for",
    audiences: [
      { who: "Employees", need: "How much leave do I have, and where is my payslip?" },
      { who: "Managers", need: "Who is in today, and what is waiting for my approval?" },
      { who: "HR teams", need: "Are our records complete and up to date?" },
    ],
    features: [],
    insideTitle: "What a system like this usually covers",
    inside: ["Employee records", "Attendance", "Leave requests", "Payroll", "Recruitment", "Onboarding", "Performance reviews", "Reports"],
    metaTitle: "HRMS Case Study | Godigitify",
    metaDescription: "A human resource management system by Godigitify that brings day-to-day people operations into one place.",
    draft: true,
  },

  "future-education": {
    color: "#5B2D90",
    headline: "A digital project for Future Education",
    intro: "A project for the education sector, where the people using a site or a system are often students, parents and staff all at once.",
    facts: [
      ["Client", "Future Education"],
      ["Type", "Education project"],
      ["Sector", "Education"],
    ],
    audienceTitle: "Who education projects serve",
    audiences: [
      { who: "Students", need: "What can I study, and how do I start?" },
      { who: "Parents", need: "Can I trust this place, and who do I call?" },
      { who: "Staff", need: "Can I update this myself, without waiting for help?" },
    ],
    features: [],
    metaTitle: "Future Education Case Study | Godigitify",
    metaDescription: "A digital project by Godigitify for Future Education, built for the education sector.",
    draft: true,
  },
};
