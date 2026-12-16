export interface NavLinkItem {
  name: string;
  href: string;
  sectionId: string;
}

export interface PartnerLogoItem {
  id: string;
  name: string;
  src: string;
  heightClass: string;
}

export interface SelectedProjectItem {
  id: string;
  title: string;
  subtitle: string;
  slides: string[];
  link?: string;
}

export interface BestProjectItem {
  id: string;
  tag: string;
  title: string;
  image: string;
  colSpan?: boolean;
  aspectRatio: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_META = {
  name: "Saif Ali",
  title: "Saif Ali Portfolio",
  email: "mesaifalee@gmail.com",
  resumeUrl: "/resume/Saif-Ali-Resume.pdf",
  linkedinUrl: "https://www.linkedin.com/in/mesaifalee/",
  whatsappDisplay: "+92 327 9986176",
  whatsappNumber: "923279986176",
  whatsappUrl: "https://wa.me/923279986176",
  copyrightYear: 2026,
  socials: [
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/mesaifalee/" },
    { label: "BEHANCE", href: "https://www.behance.net/mesaifalee" },
    { label: "GITHUB", href: "https://github.com/iamsaifaii" },
  ],
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { name: "Work", href: "/#work", sectionId: "work" },
  { name: "Services", href: "/#services", sectionId: "services" },
  { name: "Process", href: "/#process", sectionId: "process" },
  { name: "Testimonials", href: "/#testimonials", sectionId: "testimonials" },
  { name: "Faqs", href: "/#faqs", sectionId: "faqs" },
];

export const PARTNER_LOGOS: PartnerLogoItem[] = [
  {
    id: "hala-technology",
    name: "Hala Technology",
    src: "/images/partners/hala-technology.png",
    heightClass: "h-6 sm:h-7 md:h-8",
  },
  {
    id: "scaliify",
    name: "Scaliify",
    src: "/images/partners/scaliify.png",
    heightClass: "h-6 sm:h-7 md:h-8",
  },
  {
    id: "restora",
    name: "Restora",
    src: "/images/partners/restora.png",
    heightClass: "h-5 sm:h-6 md:h-7",
  },
  {
    id: "reset",
    name: "Reset Men's Salon",
    src: "/images/partners/reset.png",
    heightClass: "h-8 sm:h-9 md:h-10",
  },
  {
    id: "siha",
    name: "SIHA",
    src: "/images/partners/siha.png",
    heightClass: "h-5 sm:h-6 md:h-7",
  },
  {
    id: "la-beaute",
    name: "la beauté.",
    src: "/images/partners/la-beaute.png",
    heightClass: "h-6 sm:h-7 md:h-8",
  },
  {
    id: "mehzcla",
    name: "MEHZCLA Coastal Experience",
    src: "/images/partners/mehzcla.png",
    heightClass: "h-10 sm:h-11 md:h-12",
  },
  {
    id: "nrtc",
    name: "NRTC",
    src: "/images/partners/nrtc.png",
    heightClass: "h-10 sm:h-12 md:h-13",
  },
  {
    id: "orsanix",
    name: "ORSANIX",
    src: "/images/partners/orsanix.png",
    heightClass: "h-5 sm:h-6 md:h-7",
  },
  {
    id: "mahhir-360",
    name: "Mahhir 360",
    src: "/images/partners/mahhir-360.png",
    heightClass: "h-9 sm:h-10 md:h-11",
  },
  {
    id: "devloom",
    name: "DevLoom",
    src: "/images/partners/devloom.png",
    heightClass: "h-8 sm:h-9 md:h-10",
  },
];

export const SELECTED_PROJECTS: SelectedProjectItem[] = [
  {
    id: "reset-mens-salon",
    title: "RESET MEN'S SALON",
    subtitle: "Luxury grooming lounge and modern styling experience for men",
    slides: [
      "/images/Mockups Showcase/Showcase1.png",
      "/images/Mockups Showcase/subashowcase1.png",
    ],
    link: "https://resetmensalon.ae/",
  },
  {
    id: "restora",
    title: "RESTORA",
    subtitle: "Luxury at-home massage and wellness booking experience in Dubai",
    slides: [
      "/images/Mockups Showcase/Restora/restora-showcase.png",
      "/images/Mockups Showcase/Restora/restora-subshowcase.png",
    ],
    link: "https://www.restora.ae/",
  },
  {
    id: "siha",
    title: "SIHA",
    subtitle: "Curated botanical skincare storefront and guided routine finder",
    slides: [
      "/images/Mockups Showcase/Siha/siha-showcase.png",
      "/images/Mockups Showcase/Siha/siha-subshowcase.png",
    ],
    link: "https://siha.com.au/",
  },
  {
    id: "hala-technology",
    title: "HALA TECHNOLOGY",
    subtitle: "Digital growth agency & high-scale e-commerce web platform",
    slides: [
      "/images/Mockups Showcase/Card3/showcase3.png",
      "/images/Mockups Showcase/Card3/subshowcase3.png",
    ],
    link: "https://halatechnology.ae/",
  },
];

export const BEST_PROJECTS: BestProjectItem[] = [
  {
    id: "taxfix",
    tag: "App Redesign",
    title: "Taxfix Financial App Redesign",
    image: "/images/best-project-1.png",
    colSpan: true,
    aspectRatio: "aspect-[16/9] sm:aspect-[1.82/1]",
  },
  {
    id: "adidas",
    tag: "Brand Design",
    title: "Adidas Loyalty Experience",
    image: "/images/best-project-2.png",
    colSpan: false,
    aspectRatio: "aspect-[1/1] sm:aspect-[1.06/1]",
  },
  {
    id: "carnaval",
    tag: "App Design",
    title: "Carnaval de Nice Guide",
    image: "/images/best-project-3.png",
    colSpan: false,
    aspectRatio: "aspect-[1/1] sm:aspect-[1.06/1]",
  },
  {
    id: "female-tech",
    tag: "Brand Design",
    title: "Championing Female Value in Tech",
    image: "/images/best-project-4.png",
    colSpan: false,
    aspectRatio: "aspect-[1/1] sm:aspect-[1.06/1]",
  },
  {
    id: "step-change",
    tag: "Brand Design",
    title: "A Small STEP for Big Change",
    image: "/images/best-project-5.png",
    colSpan: false,
    aspectRatio: "aspect-[1/1] sm:aspect-[1.06/1]",
  },
];

export const TESTIMONIALS_LEFT: TestimonialItem[] = [
  {
    id: "matthew",
    quote:
      "Absolutely loved working with Saif - he is responsive, thoughtful, and detail-oriented. Would use again (and already am!!)",
    name: "Matthew Hickerson",
    role: "Vice President, JUMP Investors",
    avatar: "/images/testimonials/avatar-1.jpg",
  },
  {
    id: "ronnie",
    quote:
      "Great experience with Saif Ali! Saif is professional, creative, and easy to work with. He delivers high-quality websites, automations, and designs, and truly understands our needs.\n\nHighly recommended!",
    name: "Ronnie K. Udesen",
    role: "CEO, Dansk Lønsikring",
    avatar: "/images/testimonials/avatar-2.jpg",
  },
  {
    id: "nikhil",
    quote:
      "Working with Saif Ali was great — smooth communication and an exceptional website.",
    name: "Nikhil Mehta",
    role: "Head of Marketing, Shivalik Group",
    avatar: "/images/testimonials/avatar-4.jpg",
  },
];

export const TESTIMONIALS_RIGHT: TestimonialItem[] = [
  {
    id: "qrloo",
    quote:
      "He translated our complex product roadmap into an intuitive interface and automated workflow that our team adopted immediately.",
    name: "Aarav Sharma",
    role: "Founder, Qrloo",
    avatar: "/images/testimonials/avatar-5.jpg",
  },
  {
    id: "madan",
    quote:
      "As a legacy jewellery brand, entering the digital space was a meaningful decision for us. Saif Ali truly captured our values and vision. He didn't just design — he shaped our brand's future with thoughtful strategy and creative excellence. I highly recommend him.",
    name: "Madan Lal",
    role: "Owner, Shree Nagnechi Jewellers",
    avatar: "/images/testimonials/avatar-3.jpg",
  },
  {
    id: "rana",
    quote: "Easy to communicate and his design and development work is amazing.",
    name: "Rana Raza",
    role: "Founder and CEO, Digital Optimisers",
    avatar: "/images/testimonials/avatar-4.jpg",
  },
  {
    id: "elena",
    quote:
      "Saif was very understanding and supportive during the entire design and build process. Truly impressed with his craft and turnaround.",
    name: "Elena Rostova",
    role: "Creative Lead, Nordisk Labs",
    avatar: "/images/testimonials/avatar-6.jpg",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services do you specialize in?",
    answer:
      "I specialize in three core areas as a solo partner: custom web development (Next.js, React, TypeScript), UI/UX & brand design systems, and intelligent workflow & AI automations (n8n, Make, Zapier, and custom API integrations).",
  },
  {
    question: "How does working 1-on-1 with you compare to an agency?",
    answer:
      "You collaborate directly with me from discovery to launch — no account managers, handoff delays, or bloated retainers. Design, code, and automation live under one roof, keeping communication fast and execution cohesive.",
  },
  {
    question: "What types of automations can you build for my business?",
    answer:
      "I build lead-routing pipelines, CRM syncs, automated client onboarding, AI-assisted content or support workflows, Slack/WhatsApp alerts, and custom webhook integrations tailored to eliminate repetitive manual work.",
  },
  {
    question: "How long does a typical website or automation project take?",
    answer:
      "Most landing pages, brand identities, and targeted workflow automations ship in 1–2 weeks. Full-stack websites or multi-step product builds typically take 2–4 weeks with clear milestones and staging previews along the way.",
  },
  {
    question: "How do we communicate and share feedback during a project?",
    answer:
      "We kick off with a Google Meet discovery call to align on goals, then stay connected asynchronously via WhatsApp, email, or Loom walkthroughs plus live staging and Figma links for quick feedback.",
  },
  {
    question: "What if I need revisions or changes before launch?",
    answer:
      "Every project includes dedicated iteration rounds across both visual design and development. I refine layouts, interactions, and automation logic with you until everything feels sharp and reliable.",
  },
  {
    question: "Do you work on fixed projects or ongoing monthly support?",
    answer:
      "I offer both. Choose a fixed-scope package for a specific website launch, brand refresh, or automation pipeline — or an ongoing retainer if you want continuous feature updates, design tweaks, and workflow maintenance.",
  },
  {
    question: "Will I receive full ownership of the code, designs, and workflows?",
    answer:
      "Yes, 100%. Upon handoff you get full access to the source code repository, Figma design files, brand assets, and live automation scenarios with clean documentation so your team is never locked in.",
  },
];

export const CONTACT_FORM_OPTIONS = {
  services: [
    "Workflow & AI Automation",
    "Full-Stack Website Development",
    "UI/UX & Web Design",
    "Branding & Logo Design",
    "No-Code Development (Framer / Webflow)",
    "Custom Web App / SaaS Product",
  ],
  timelines: ["Immediately", "Within a month", "Not sure yet"],
  sources: ["LinkedIn", "Behance", "GitHub", "Referral", "Other"],
  bannerImages: [
    "/images/Mockups Showcase/Showcase1.png",
    "/images/best-project-1.png",
    "/images/Mockups Showcase/Restora/restora-showcase.png",
    "/images/best-project-3.png",
    "/images/Mockups Showcase/Siha/siha-showcase.png",
    "/images/best-project-4.png",
    "/images/Mockups Showcase/Card3/showcase3.png",
    "/images/best-project-5.png",
  ],
} as const;
