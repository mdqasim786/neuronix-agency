export const siteConfig = {
  name: "Neuronix Tech Labs",
  shortName: "Neuronix",
  tagline:
    "Building modern websites, software, AI systems, and automations from Pakistan for businesses worldwide.",
  email: "hello@Neuronix.tech",
  whatsapp: "+92 318 4671907",
  phone: "+92 318 4671907",
  url: "https://Neuronixtechlabs.io",
  location: "Pakistan-based, serving worldwide",
  responseTime: "within 1 hour",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/Neuronixtechlabs",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/Neuronixtechlabs",
    icon: "instagram",
  },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "email" },
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteConfig.phone.replace(/\s/g, "")}`,
    icon: "whatsapp",
  },
];

export const services = [
  {
    id: "web-app",
    title: "Web & App Development",
    short: "Fast, scalable websites and applications designed around your business workflows, customers, and growth goals.",
    full: "We design and build fast, scalable websites and applications tailored to your customers, workflows, and growth plans.",
    capabilities: [
      "Corporate websites",
      "Landing pages",
      "SaaS applications",
      "E-commerce platforms",
      "Internal dashboards",
      "Mobile-friendly web applications",
      "API integrations",
      "Performance optimization",
      "Maintenance and improvements",
    ],
    suitableFor: ["Startups", "SMEs", "Service businesses", "E-commerce brands", "Companies modernizing existing software"],
    tags: ["Corporate Websites", "SaaS Applications", "E-commerce Platforms", "Internal Dashboards"],
  },
  {
    id: "seo",
    title: "SEO & Performance",
    short: "Technical and on-page SEO improvements that strengthen visibility, performance, and search-engine accessibility.",
    full: "We improve the technical foundation, structure, speed, and content accessibility of websites to support stronger search visibility.",
    capabilities: [
      "Technical SEO audits",
      "On-page optimization",
      "Site structure improvements",
      "Core Web Vitals",
      "Performance optimization",
      "Metadata and structured content",
      "Search Console setup",
      "SEO-focused development",
    ],
    suitableFor: ["Businesses with existing websites", "Startups launching new sites", "E-commerce stores", "Content-driven businesses"],
    tags: ["Technical SEO", "On-page Optimization", "Performance Improvement", "SEO Audits"],
  },
  {
    id: "ai-systems",
    title: "AI Systems Development",
    short: "Custom AI-powered systems designed to support customer service, analysis, content workflows, and internal operations.",
    full: "We build custom AI-powered systems designed around practical business use cases rather than technology trends.",
    capabilities: [
      "AI assistants",
      "Customer-support chat systems",
      "Knowledge-base search",
      "Document analysis",
      "Intelligent content workflows",
      "Internal AI tools",
      "API-based AI integrations",
      "Custom business interfaces",
    ],
    suitableFor: ["Customer-service teams", "Knowledge-heavy organizations", "Content teams", "Operations teams"],
    tags: ["AI Assistants", "Intelligent Search", "Custom Chat Systems", "AI Workflows"],
  },
  {
    id: "automation",
    title: "AI Automation",
    short: "Automations that reduce repetitive work, connect business tools, and improve operational efficiency.",
    full: "We automate repetitive business processes, connect tools, and reduce unnecessary manual work.",
    capabilities: [
      "Lead-management workflows",
      "Email automation",
      "CRM integrations",
      "Data synchronization",
      "Reporting automation",
      "Customer onboarding",
      "Notifications and approvals",
      "AI-assisted workflows",
      "Make, Zapier, APIs, and custom automation",
    ],
    suitableFor: ["Sales teams", "Operations teams", "Customer success teams", "Growing businesses"],
    tags: ["Workflow Automation", "Lead Management", "Email Automation", "CRM Integrations"],
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    short: "Clean, conversion-focused interface design that makes complex products easier to understand and use.",
    full: "We design intuitive user interfaces and product flows that make digital experiences clearer, faster, and easier to trust.",
    capabilities: [
      "User research",
      "Wireframing and prototyping",
      "Responsive interface design",
      "Design systems",
      "Conversion-focused layouts",
      "UX audits",
      "Figma-to-code handoff",
    ],
    suitableFor: ["Startups", "Product teams", "Service businesses", "E-commerce brands"],
    tags: ["UX Audits", "Wireframes", "Design Systems", "Figma Handoff"],
  },
  {
    id: "support",
    title: "Maintenance & Support",
    short: "Ongoing support for performance, reliability, updates, and continuous improvements after launch.",
    full: "We help businesses keep their digital products stable, secure, and improving over time through maintenance and growth support.",
    capabilities: [
      "Bug fixes and updates",
      "Performance monitoring",
      "Security patching",
      "Feature additions",
      "Hosting support",
      "Analytics and reporting",
      "Content and layout updates",
    ],
    suitableFor: ["Businesses with live websites", "SaaS teams", "Marketing teams", "Growing companies"],
    tags: ["Performance Monitoring", "Security Patches", "Support Retainers", "Release Updates"],
  },
];

export const projects = [
  {
    name: "Exeton",
    slug: "exeton",
    category: "Web Development",
    description:
      "A comprehensive corporate technology platform with more than 40 responsive pages, built with React, TypeScript, and Tailwind CSS.",
    role: "Frontend development, component architecture, Figma-to-code implementation",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    scope: "40+ responsive pages from design to production",
    image: null,
  },
  {
    name: "LuminaAI",
    slug: "lumina-ai",
    category: "AI",
    description:
      "A modern conversational AI application featuring an intuitive chat interface, real-time API integrations, and a responsive frontend architecture.",
    role: "Frontend development, API integration, UI architecture",
    technologies: ["AI", "API Integration", "Responsive UI", "React"],
    scope: "Production-ready conversational interface",
    image: null,
  },
  {
    name: "QuickBill",
    slug: "quickbill",
    category: "SaaS",
    description:
      "A SaaS business application with dashboard analytics, workflow management, and billing automation designed for speed and clarity.",
    role: "Full-stack development, UX design, dashboard architecture",
    technologies: ["SaaS", "Dashboard", "UX Design", "Full-stack"],
    scope: "Live SaaS platform with dashboard and workflow features",
    image: null,
  },
];

const portfolioDomains = [
  "AI Products",
  "Automobile",
  "Beauty and Skincare",
  "E Commerce",
  "Education",
  "Finance",
  "Fitness & Gym",
  "Food",
  "Hardware Tools",
  "Healthcare",
  "Law Firms",
  "Logistics & Transportation",
  "Real Estate",
  "SaaS",
  "Travel & Tourism",
];

const portfolioNames: Record<string, string> = {
  "AI Products": "AI Powered Websites",
};

const portfolioFeatured: string[] = ["AI Products"];

export const portfolio = portfolioDomains.map((name) => ({
  name: portfolioNames[name] ?? name,
  featured: portfolioFeatured.includes(name),
  desktop: [1, 2, 3].map((n) => `/images/${name}/${n}.webp`),
  mobile: [1, 2, 3, 4, 5, 6].map((n) => `/images/${name}/mobile${n}.webp`),
}));

export const testimonials = [
  {
    name: "Ahmed Raza",
    company: "TechVentures PK",
    heading: "Game-changer for our business.",
    body: "We were struggling with our online presence until Neuronix stepped in. Their AI-driven SEO strategy doubled our organic traffic in just 8 weeks. The team truly understands the local market while delivering global standards. Highly recommend their services to any business looking to scale.",
  },
  {
    name: "Fatima Khan",
    company: "Zara Digital",
    heading: "Built our entire tech stack.",
    body: "Neuronix didn't just build us a website — they built a complete digital ecosystem. From web development to AI automation, everything works seamlessly. What sets them apart is how accessible and responsive they are. Truly world-class.",
  },
  {
    name: "Omar Hassan",
    company: "BrightStack Solutions",
    heading: "Exceptional AI implementation.",
    body: "Neuronix designed and deployed a custom AI assistant for our customer support team. The system reduced response time by 60% and our team could not be happier with how intuitive it is to use. The integration was seamless and the results speak for themselves.",
  },
  {
    name: "Sara Mahmood",
    company: "Urban Retail Co.",
    heading: "Our online presence transformed.",
    body: "From a basic brochure site to a fully functional e-commerce platform, Neuronix delivered beyond expectations. Sales through the website increased significantly in the first month after launch. The attention to detail and user experience is outstanding.",
  },
  {
    name: "Bilal Tariq",
    company: "GrowthStack",
    heading: "Automation that actually works.",
    body: "We needed to automate our lead management and follow-ups. Neuronix built a workflow that saves our team over 20 hours a week. Professional, responsive, and technically sharp. They understood our needs quickly and delivered exactly what we were looking for.",
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most websites are delivered within 2–6 weeks, while larger custom systems depend on project scope.",
  },
  {
    q: "What technologies do you use?",
    a: "We build with modern technologies including React, Next.js, Node.js, Laravel, Firebase, AI APIs, and cloud platforms.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer ongoing maintenance, updates, security monitoring, and technical support after deployment.",
  },
  {
    q: "How do we get started?",
    a: "Simply submit the contact form or message us on WhatsApp, and we'll schedule a discovery call to discuss your requirements.",
  },
  {
    q: "Can you work with our existing team or tools?",
    a: "Yes. We integrate with your current stack, collaborate with your in-house team, and adapt to your existing workflows and tooling.",
  },
];

export const processSteps = [
  { num: "01", title: "Discovery", desc: "We understand your goals, audience, requirements, and current challenges." },
  { num: "02", title: "Strategy", desc: "We define the scope, user experience, technology, milestones, and delivery plan." },
  { num: "03", title: "Design & Development", desc: "We turn the strategy into a polished, responsive, and scalable digital product." },
  { num: "04", title: "Testing & Launch", desc: "We test functionality, responsiveness, accessibility, performance, and production readiness." },
  { num: "05", title: "Support & Growth", desc: "We provide post-launch support, improvements, maintenance, and future development." },
];

export const whyUsItems = [
  {
    title: "Founder-led execution",
    desc: "Every project is directly managed by the person responsible for its strategy and delivery.",
  },
  {
    title: "Business-first development",
    desc: "Technology decisions are based on your business goals, user needs, and long-term growth.",
  },
  {
    title: "AI-native workflows",
    desc: "We use modern AI-assisted development processes to improve speed while maintaining code quality.",
  },
  {
    title: "Clear communication",
    desc: "Projects include transparent milestones, regular updates, and documented progress.",
  },
];

export const values = [
  {
    title: "Clarity",
    desc: "Straightforward communication, scope, timelines, and expectations.",
  },
  {
    title: "Ownership",
    desc: "Every project is treated with responsibility from planning to launch.",
  },
  {
    title: "Practical Innovation",
    desc: "Technology is selected because it solves a real problem, not because it is fashionable.",
  },
  {
    title: "Quality",
    desc: "Responsive interfaces, maintainable code, testing, and reliable implementation.",
  },
  {
    title: "Long-Term Thinking",
    desc: "Solutions are designed with future growth, maintenance, and expansion in mind.",
  },
];

export const engagementModels = [
  {
    title: "Project-Based",
    desc: "Best for clearly defined websites, applications, or automation systems with fixed scope and timeline.",
  },
  {
    title: "Ongoing Development",
    desc: "Best for businesses requiring continuous improvements, feature development, and iteration.",
  },
  {
    title: "Technical Partnership",
    desc: "Best for companies needing long-term support across software, AI, and automation.",
  },
];

export const techCapabilities = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express", "MongoDB", "PostgreSQL", "APIs"],
  ai: ["AI APIs", "FastAPI", "Make", "Zapier", "Workflow automation"],
  devops: ["GitHub", "Vercel", "Railway", "Render", "Supabase"],
};

export const pricingPlans = [
  {
    name: "Starter Website",
    price: { pkr: "PKR 35,000", usd: "$399" },
    period: "starting from",
    features: [
      "Responsive Design",
      "Up to 5 Pages",
      "Contact Form",
      "Basic SEO Setup",
      "Speed Optimization",
      "14-Day Delivery",
    ],
  },
  {
    name: "Business Website",
    price: { pkr: "PKR 85,000", usd: "$999" },
    period: "starting from",
    features: [
      "Custom design and CMS",
      "Advanced SEO",
      "Lead Capture Forms",
      "WhatsApp / CRM Integration",
      "3-4 weeks delivery",
    ],
    popular: true,
  },
  {
    name: "Custom Product",
    price: { pkr: "Request a Quote", usd: "Request a Quote" },
    period: "",
    features: [
      "AI Automation",
      "Custom Dashboards",
      "Web Applications",
      "Mobile Apps",
      "Discovery Workshop",
      "Dedicated Project Manager",
      "Flexible Timeline",
    ],
  },
];

export const metadataConfig = {
  home: {
    title: "Neuronix Tech Labs | Web, AI and Automation Solutions",
    description:
      "A Pakistan-based technology agency building websites, applications, AI systems, and business automations for companies worldwide.",
  },
  services: {
    title: "Services | Neuronix Tech Labs",
    description:
      "Web and app development, SEO optimization, AI systems development, and AI business automation services for Pakistani and international businesses.",
  },
  work: {
    title: "Selected Work | Neuronix Tech Labs",
    description:
      "Explore selected websites, applications, AI products, and digital systems built by Neuronix Tech Labs.",
  },
  about: {
    title: "About | Neuronix Tech Labs",
    description:
      "A founder-led Pakistan-based technology agency building modern digital products for clients worldwide.",
  },
  contact: {
    title: "Start a Project | Neuronix Tech Labs",
    description:
      "Start your project with Neuronix Tech Labs. Tell us what you are building and we will recommend the most practical technical approach.",
  },
};
