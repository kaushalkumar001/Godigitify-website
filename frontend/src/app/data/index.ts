export interface NavItem {
  title: string;
  href: string;
  description?: string;
  iconName?: string;
  badge?: string;
}

export const PRODUCTS_NAV: {
  categories: {
    category: string;
    items: {
      title: string;
      description: string;
      href: string;
      icon: string;
      badge?: string;
    }[];
  }[];
  featured: {
    title: string;
    description: string;
    cta: string;
    href: string;
    imageTag: string;
  };
} = {
  categories: [
    {
      category: "Creation & Design",
      items: [
        {
          title: "Website Builder",
          description: "Award-winning templates & intuitive drag-and-drop designer",
          href: "/products#builder",
          icon: "Layout",
          badge: "Popular",
        },
        {
          title: "AI Website Generator",
          description: "Generate tailored full websites and copy in seconds with AI",
          href: "/products#ai",
          icon: "Sparkles",
          badge: "New",
        },
        {
          title: "Designer Templates",
          description: "Explore 200+ industry-crafted, responsive templates",
          href: "/products#templates",
          icon: "Palette",
        },
        {
          title: "Custom Domains",
          description: "Find and connect the perfect domain name with free SSL",
          href: "/products#domains",
          icon: "Globe",
        },
      ],
    },
    {
      category: "Commerce & Business",
      items: [
        {
          title: "Online Store",
          description: "Sell physical & digital products with unified checkout",
          href: "/products#store",
          icon: "ShoppingBag",
          badge: "Growth",
        },
        {
          title: "Appointments & Bookings",
          description: "Integrated scheduling, calendar sync, and client management",
          href: "/products#bookings",
          icon: "Calendar",
        },
        {
          title: "Member Areas & Courses",
          description: "Monetize content, video courses, and private communities",
          href: "/products#memberships",
          icon: "Lock",
        },
        {
          title: "Invoicing & Payments",
          description: "Accept global credit cards, Apple Pay, PayPal & Stripe",
          href: "/products#payments",
          icon: "CreditCard",
        },
      ],
    },
    {
      category: "Marketing & Growth",
      items: [
        {
          title: "Email Campaigns",
          description: "Automated newsletters matched perfectly to your site styling",
          href: "/products#email",
          icon: "Mail",
        },
        {
          title: "SEO & Social Tools",
          description: "Built-in metadata, auto-sitemaps, and social post creation",
          href: "/products#seo",
          icon: "TrendingUp",
        },
        {
          title: "Analytics & Insights",
          description: "Real-time traffic, conversion rates, and revenue dashboards",
          href: "/products#analytics",
          icon: "BarChart3",
        },
      ],
    },
  ],
  featured: {
    title: "Introducing Godigitify Studio 2.0",
    description: "Build custom digital experiences at speed with generative design tokens and multi-channel commerce.",
    cta: "Explore Studio 2.0",
    href: "/products",
    imageTag: "Next-Gen Engine",
  },
};

export const SOLUTIONS_NAV: {
  categories: {
    category: string;
    items: {
      title: string;
      description: string;
      href: string;
      icon: string;
    }[];
  }[];
  industryHighlights: {
    name: string;
    desc: string;
    link: string;
  }[];
} = {
  categories: [
    {
      category: "By Audience",
      items: [
        {
          title: "Creators & Artists",
          description: "Portfolios, digital downloads, and subscriber clubs",
          href: "/solutions#creators",
          icon: "Camera",
        },
        {
          title: "Small Businesses & Retail",
          description: "Local SEO, inventory management, and fast mobile storefronts",
          href: "/solutions#small-business",
          icon: "Store",
        },
        {
          title: "Agencies & Freelancers",
          description: "Client management workspace, white-labeling & billing",
          href: "/solutions#agencies",
          icon: "Briefcase",
        },
        {
          title: "Enterprise & Brands",
          description: "Multi-site governance, SSO, SLA guarantees & dedicated support",
          href: "/solutions#enterprise",
          icon: "Building2",
        },
      ],
    },
    {
      category: "By Industry",
      items: [
        {
          title: "Restaurants & Hospitality",
          description: "Digital menus, table reservations, and pickup ordering",
          href: "/solutions#hospitality",
          icon: "Utensils",
        },
        {
          title: "Health, Fitness & Wellness",
          description: "Class scheduling, waivers, and trainer memberships",
          href: "/solutions#wellness",
          icon: "Activity",
        },
        {
          title: "Professional Services",
          description: "Consultants, attorneys, accountants, and finance firms",
          href: "/solutions#services",
          icon: "Award",
        },
        {
          title: "Fashion & Lifestyle",
          description: "High-res lookbooks, Instagram feeds, and pre-orders",
          href: "/solutions#fashion",
          icon: "Sparkles",
        },
      ],
    },
  ],
  industryHighlights: [
    {
      name: "Borough Barber",
      desc: "Increased booking volume by 320% after switching to Godigitify Bookings.",
      link: "/solutions#case-studies",
    },
    {
      name: "Balance Studio",
      desc: "Over $1.2M in class memberships processed seamlessly in year one.",
      link: "/solutions#case-studies",
    },
  ],
};

export interface TemplateCard {
  id: string;
  title: string;
  subtitle: string;
  category: "Wellness" | "Editorial" | "Services" | "Fashion" | "Tech" | "Commerce";
  tags: string[];
  theme: "dark" | "light" | "warm" | "editorial";
  accentColor: string;
  description: string;
  previewUrl: string;
}

export const SHOWCASE_TEMPLATES: TemplateCard[] = [
  {
    id: "borough-barber",
    title: "BOROUGH BARBER",
    subtitle: "EST 2019 • CRAFT GROOMING & SALON",
    category: "Services",
    tags: ["Bookings", "Lookbook", "Store"],
    theme: "warm",
    accentColor: "#9e7751",
    description: "Bold editorial typography with dark warm photography and integrated appointment booking.",
    previewUrl: "/templates/borough-barber",
  },
  {
    id: "balance-wellness",
    title: "Balance",
    subtitle: "(WELLNESS CENTER & SPA)",
    category: "Wellness",
    tags: ["Services", "Facilities", "Memberships", "Bookings"],
    theme: "dark",
    accentColor: "#38bdf8",
    description: "Sleek dark glassmorphic layout tailored for high-end yoga studios, retreats, and wellness clinics.",
    previewUrl: "/templates/balance",
  },
  {
    id: "academic-lessons",
    title: "ACADEMIC LESSONS",
    subtitle: "SCOTT SMITH TUTORING & MENTORSHIP",
    category: "Editorial",
    tags: ["Lessons", "Testimonials", "Enquiry"],
    theme: "editorial",
    accentColor: "#d97706",
    description: "Refined serif typography with cream textured paper aesthetic and intuitive course enrollments.",
    previewUrl: "/templates/academic-lessons",
  },
  {
    id: "luxe-atelier",
    title: "ATELIER NOIR",
    subtitle: "HAUTE COUTURE & READY-TO-WEAR",
    category: "Fashion",
    tags: ["Shop", "Collection 2026", "Cart"],
    theme: "dark",
    accentColor: "#e2e8f0",
    description: "Minimalist monochromatic catalog designed to make high-end apparel look iconic.",
    previewUrl: "/templates/atelier",
  },
  {
    id: "pulse-technologies",
    title: "PULSE MATRIX",
    subtitle: "AI DATA INFRASTRUCTURE FOR SCALE",
    category: "Tech",
    tags: ["Docs", "API", "Free Trial"],
    theme: "dark",
    accentColor: "#a855f7",
    description: "Futuristic dark mode with neon gradients, code snippets, and live metric indicators.",
    previewUrl: "/templates/pulse",
  },
  {
    id: "artisan-brew",
    title: "ORIGIN ROASTERS",
    subtitle: "SINGLE-ORIGIN SPECIALTY COFFEE",
    category: "Commerce",
    tags: ["Subscriptions", "Beans", "Cafe Locator"],
    theme: "warm",
    accentColor: "#b45309",
    description: "Sensory rich color palettes with coffee subscription funnel and wholesale inquiry forms.",
    previewUrl: "/templates/origin",
  },
];

export const CORE_FEATURES = [
  {
    icon: "Layers",
    title: "Intuitive Fluid Engine™",
    description: "Position any text, image, form, or block exactly where you want with pixel-perfect responsive precision.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    badge: "Drag & Drop",
  },
  {
    icon: "Sparkles",
    title: "Generative AI Creative Suite",
    description: "Draft persuasive copy, generate custom illustrations, and translate entire pages across 40+ languages instantly.",
    gradient: "from-purple-500/20 to-pink-500/20",
    badge: "AI Powered",
  },
  {
    icon: "ShoppingBag",
    title: "Unified Omnichannel Commerce",
    description: "Sell products, recurring subscriptions, digital files, and tickets with one-click multi-currency checkout.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    badge: "Global Checkout",
  },
  {
    icon: "Zap",
    title: "Global Edge Cloud & Zero Maintenance",
    description: "Sub-second load times globally powered by worldwide edge CDN, free automatic SSL, and 99.99% SLA uptime.",
    gradient: "from-amber-500/20 to-orange-500/20",
    badge: "Ultra Fast",
  },
  {
    icon: "BarChart3",
    title: "Built-In Marketing & Live Analytics",
    description: "Track conversions, run automated abandon-cart email sequences, and rank higher on Google effortlessly.",
    gradient: "from-indigo-500/20 to-violet-500/20",
    badge: "Conversion Pro",
  },
  {
    icon: "ShieldCheck",
    title: "Enterprise Grade Protection",
    description: "SOC 2 Type II certified, GDPR compliant, DDoS mitigation, and automatic daily site backups.",
    gradient: "from-rose-500/20 to-red-500/20",
    badge: "High Security",
  },
];

export const STATS = [
  { value: "10M+", label: "Websites Launched Worldwide", detail: "Across 160+ countries" },
  { value: "99.99%", label: "Platform Uptime SLA", detail: "Global edge CDN infrastructure" },
  { value: "$4.8B+", label: "Merchant Revenue Generated", detail: "Zero hidden transaction fees on Pro" },
  { value: "24/7", label: "Expert Human Support", detail: "Avg response under 2 minutes" },
];

export const TESTIMONIALS = [
  {
    quote: "Godigitify gave our boutique wellness center the editorial prestige of a luxury brand. Our online bookings quadrupled in the first month.",
    author: "Elena Rostova",
    role: "Founder & Creative Director",
    company: "Balance Sanctuary, New York",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    quote: "We migrated 12 client websites from WordPress to Godigitify. Building takes half the time, client handoff is seamless, and zero plugin maintenance.",
    author: "Marcus Chen",
    role: "Principal",
    company: "Vanguard Design Co., San Francisco",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
  {
    quote: "The combination of high-end visual design and lightning-fast commerce is unparalleled. It truly turned our indie brand into a global phenomenon.",
    author: "Sofia Al-Mansoor",
    role: "Co-Founder",
    company: "Atelier Noir Apparel, London",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    rating: 5,
  },
];

export const PRICING_PLANS = [
  {
    id: "personal",
    name: "Personal",
    tagline: "Ideal for portfolios, blogs, and personal projects",
    monthlyPrice: 16,
    annualPrice: 12,
    popular: false,
    features: [
      "Custom free domain for 1 year",
      "Unlimited bandwidth & storage",
      "Mobile-optimized templates",
      "SSL Security Certificate",
      "24/7 Customer Support",
      "Basic Site Analytics",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "business",
    name: "Business",
    tagline: "For growing businesses ready to accept bookings & leads",
    monthlyPrice: 28,
    annualPrice: 21,
    popular: true,
    features: [
      "Everything in Personal, plus:",
      "Complete E-commerce & Checkout",
      "Integrated Appointments & Bookings",
      "Professional Google Workspace Email",
      "Advanced Traffic & Revenue Analytics",
      "Complete CSS & JavaScript Customization",
      "Gift Cards & Abandoned Cart Recovery",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "commerce",
    name: "Commerce Pro",
    tagline: "For high-volume online retailers and scaleups",
    monthlyPrice: 46,
    annualPrice: 36,
    popular: false,
    features: [
      "Everything in Business, plus:",
      "0% Transaction Fees",
      "Customer Subscriptions & Member Areas",
      "Real-time Carrier Shipping Rates",
      "Advanced Inventory & Batch Orders",
      "Dynamic Discounting & Upsell Triggers",
      "Priority VIP Support Queue",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large organizations with multi-site & security needs",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    popular: false,
    features: [
      "Unlimited Multi-Site Governance",
      "Single Sign-On (SSO / SAML)",
      "Dedicated Technical Account Manager",
      "Custom SLA with 99.99% Uptime Guarantee",
      "Custom Contract & Invoice Billing",
      "Security Audits & Compliance Reviews",
    ],
    cta: "Contact Enterprise Sales",
  },
];

export const FAQS = [
  {
    q: "How does the 14-day free trial work?",
    a: "You get unrestricted access to all Godigitify tools, template engines, and store management features for 14 days. No credit card is required to begin.",
  },
  {
    q: "Can I transfer an existing custom domain to Godigitify?",
    a: "Yes. You can seamlessly connect domains registered on GoDaddy, Namecheap, Google Domains, Cloudflare, or transfer them directly to Godigitify for unified DNS management.",
  },
  {
    q: "Can I switch plans or cancel at any time?",
    a: "Absolutely. You can upgrade, downgrade, or cancel your monthly or annual subscription directly from your billing portal with zero penalties.",
  },
  {
    q: "Do you offer enterprise security & custom SLAs?",
    a: "Yes. For high-volume organizations, we offer custom SOC 2 Type II compliance reports, SAML SSO integrations, 99.99% SLA guarantees, and dedicated solutions engineering.",
  },
];

export const FOOTER_LINKS = {
  products: [
    { title: "Website Builder", href: "/products#builder" },
    { title: "AI Site Generator", href: "/products#ai" },
    { title: "Templates & Themes", href: "/products#templates" },
    { title: "Online Stores", href: "/products#store" },
    { title: "Bookings & Scheduling", href: "/products#bookings" },
    { title: "Member Areas", href: "/products#memberships" },
    { title: "Domains & Hosting", href: "/products#domains" },
    { title: "Email Marketing", href: "/products#email" },
  ],
  solutions: [
    { title: "Creators & Artists", href: "/solutions#creators" },
    { title: "Small Business", href: "/solutions#small-business" },
    { title: "Agencies & Freelancers", href: "/solutions#agencies" },
    { title: "Enterprise", href: "/solutions#enterprise" },
    { title: "Restaurants", href: "/solutions#hospitality" },
    { title: "Fitness & Wellness", href: "/solutions#wellness" },
    { title: "Professional Services", href: "/solutions#services" },
  ],
  resources: [
    { title: "Help Center", href: "/contact" },
    { title: "Design Inspiration", href: "/products#templates" },
    { title: "API Documentation", href: "/products" },
    { title: "Community Forum", href: "/contact" },
    { title: "Webinars & Guides", href: "/products" },
    { title: "System Status", href: "/contact" },
  ],
  company: [
    { title: "About Godigitify", href: "/about" },
    { title: "Careers", href: "/contact" },
    { title: "Press & Media", href: "/contact" },
    { title: "Brand Assets", href: "/contact" },
    { title: "Contact Us", href: "/contact" },
    { title: "Partner Program", href: "/solutions#agencies" },
  ],
};
