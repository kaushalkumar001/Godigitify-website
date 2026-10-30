export interface StatItem {
  value: string;
  label: string;
  isHighlighted: boolean;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface WhyChooseUsCardItem {
  number?: string;
  title: string;
  description: string;
  image: string;
  isDark?: boolean;
}

export interface G360StageItem {
  number: string;
  title: string;
  description: string;
  isHighlighted: boolean;
}

export interface ReviewItem {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface BlogPostItem {
  date: string;
  comments: string;
  title: string;
  snippet: string;
  imageBg: string;
}

export const WHY_GODIGITIFY_DATA = {
  // Hero Section
  hero: {
    kicker: "WHY GODIGITIFY™",
    title: "One Partner Across Your",
    titleHighlight: "Entire Digital Journey",
    description:
      "We engineer intelligent, secure, and resilient digital systems that solve complex business challenges and drive measurable market growth.",
    primaryBtn: "Get Started",
    secondaryBtn: "Contact Us",
    stats: [
      {
        value: "99.98%",
        label: "Uptime SLA",
        isHighlighted: true,
      },
      {
        value: "3.8x",
        label: "Velocity Boost",
        isHighlighted: false,
      },
      {
        value: "100%",
        label: "IP Ownership",
        isHighlighted: false,
      },
      {
        value: "24/7",
        label: "Senior Access",
        isHighlighted: false,
      },
    ] as StatItem[],
  },

  // About Us / 21. WHY GODIGITIFY™
  about: {
    kicker: "ABOUT US",
    title: "One Partner Across Your Entire Digital Journey",
    description:
      "Godigitify bridges high-level digital strategy with deep technical execution. We don't just write code; we architect systems that scale with your business.",
    bullets: [
      "AI-Enabled by Design — Genuinely improving products, operations, and decisions.",
      "Security-First Engineering — Privacy, resilience, and compliance throughout.",
      "Business-First Thinking — Starting with business problems, not tech trends.",
      "Integrated Digital Ecosystem — Connecting software, cloud, and brand growth.",
    ],
    btnText: "Learn More",
    btnHref: "#g360-framework",
  },


  // Why Choose Us
  whyChooseUs: {
    kicker: "Why Choose Godigitify™",
    title: "Your Goals, Our Commitment",
    description:
      "We turn emerging technologies, enterprise-grade security, and end-to-end full stack engineering into measurable business momentum.",
    cards: [
      {
        number: "1",
        title: "AI-Powered Innovation",
        description:
          "We turn AI and emerging technologies into practical business solutions.",
        image: "/images/why-choose-us/ai-powered-innovation.jpg",
        isDark: false,
      },
      {
        number: "2",
        title: "Security by Design",
        description:
          "We build secure, reliable systems you can trust.",
        image: "/images/why-choose-us/security-by-design.jpg",
        isDark: true,
      },
      {
        number: "3",
        title: "One Partner. Complete Execution.",
        description:
          "From software to digital growth, we bring everything together.",
        image: "/images/why-choose-us/complete-execution.jpg",
        isDark: false,
      },
    ] as WhyChooseUsCardItem[],
  },

  // 22. GODIGITIFY™ DELIVERY FRAMEWORK (G360™)
  g360: {
    kicker: "OUR CORE SERVICES",
    title: "G360™ Delivery Framework",
    subtitle:
      "The Godigitify Digital Transformation Lifecycle: Discover → Architect → Engineer → Secure → Activate → Scale",
    stages: [
      {
        number: "01",
        title: "Discover",
        description:
          "Understand the business, processes, users, market, and core strategic objectives.",
        isHighlighted: false,
      },
      {
        number: "02",
        title: "Architect",
        description:
          "Design the technology, experience, security, and growth architecture.",
        isHighlighted: true,
      },
      {
        number: "03",
        title: "Engineer",
        description:
          "Build the platform, application, automation, or connected digital ecosystem.",
        isHighlighted: false,
      },
      {
        number: "04",
        title: "Secure",
        description:
          "Embed digital trust, security controls, reliability, and automated governance.",
        isHighlighted: false,
      },
      {
        number: "05",
        title: "Activate",
        description:
          "Deploy technology and activate customer, business, and omnichannel brand channels.",
        isHighlighted: false,
      },
      {
        number: "06",
        title: "Scale",
        description:
          "Measure performance, optimize workloads, automate further, and continuously evolve.",
        isHighlighted: false,
      },
    ] as G360StageItem[],
  },

  // 23. OUR MASTER DIFFERENTIATOR
  differentiator: {
    kicker: "OUR MASTER DIFFERENTIATOR",
    title: "From Technology Vendor to Digital Growth Partner",
    subtitle: "Godigitify™ sits at the intersection of:",
    intersections: [
      "Software Engineering",
      "Artificial Intelligence",
      "Business Automation",
      "Cybersecurity",
      "Digital Experience",
      "Digital Brand Engineering™",
    ],
    advantageLead: "This creates our core competitive advantage:",
    advantageQuote:
      "We Don't Just Digitize Businesses. We Engineer Intelligent, Secure and Trusted Digital Businesses.",
  },

  // Our Client Say
  reviews: {
    kicker: "OUR CLIENT SAY",
    title: "Trusted by Modern Engineering Leaders",
    subtitle:
      "Hear from CTOs, founders, and digital directors who have partnered with Godigitify.",
    items: [
      {
        name: "Alex Ina",
        role: "Web Designer & VP",
        quote:
          "Godigitify delivered our entire multi-tenant portal 2 months ahead of schedule with zero architectural debt. A rare technical partner.",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      },
      {
        name: "Mikel Boson",
        role: "Graphic Design Lead",
        quote:
          "Their G360™ framework kept every stakeholder aligned. The security-first mindset gave our compliance board immediate confidence.",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      },
      {
        name: "Anna Hoon",
        role: "Senior Full-Stack Developer",
        quote:
          "Direct Slack access to their lead architects eliminated all usual agency bureaucracy. Exceptional engineering quality and velocity.",
        avatar:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
      },
    ] as ReviewItem[],
  },

  // Our Latest Blog / Case Studies
  blog: {
    kicker: "OUR LATEST INSIGHTS",
    title: "Recent Engineering Insights",
    subtitle:
      "Deep-dives into AI agent swarms, cloud scale, and enterprise digital architecture.",
    posts: [
      {
        date: "March 15, 2026",
        comments: "10 Comments",
        title: "AI-First Digital Engineering",
        snippet:
          "How autonomous agent swarms and hybrid RAG are cutting operational costs across enterprise workflows.",
        imageBg: "from-[#47216B] to-[#7B39B6]",
      },
      {
        date: "March 11, 2026",
        comments: "12 Comments",
        title: "Modernizing Cloud Systems",
        snippet:
          "Migrating legacy monolithic workloads to event-driven architectures with zero customer downtime.",
        imageBg: "from-[#2B1440] to-[#5B2D90]",
      },
      {
        date: "March 08, 2026",
        comments: "15 Comments",
        title: "Enterprise UX & Scale",
        snippet:
          "Designing user-centric digital experiences that convert complex workflows into friction-free products.",
        imageBg: "from-[#47216B] to-[#361852]",
      },
    ] as BlogPostItem[],
  },

  // Call to Action
  cta: {
    headline: "Ready to accelerate your digital transformation?",
    subheadline:
      "Join forward-thinking enterprise leaders and scaleups who trust Godigitify to deliver secure, AI-native software and resilient digital infrastructure.",
    primaryBtn: "Schedule a Discovery Workshop",
    secondaryBtn: "View All Capabilities",
  },
};
