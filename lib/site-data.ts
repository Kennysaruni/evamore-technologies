import { SITE, PRICING, PUBLIC_IMAGES } from "@/src/config/site";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
  previewType: "website" | "seo" | "followup" | "care";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  caption: string;
  tag: string;
  highlights: string[];
}

export interface ClientProject {
  slug: string;
  name: string;
  leader?: string;
  domain: string;
  liveUrl?: string;
  screenshot: string;
  screenshotAlt: string;
  screenshotWidth: number;
  screenshotHeight: number;
  screenshotFit?: "cover-top" | "contain-light";
  businessType: string;
  oneLineResult: string;
  problem: string;
  whatWeDid: string[];
  resultMetric: string;
  resultDetail: string;
  tags: string[];
  accentTone: string;
}

export interface TestimonialItem {
  company: string;
  domain: string;
  leader: string;
  role: string;
  category: string;
  quote: string;
  highlightMetric: string;
  initials: string;
}

export interface ClientQuestionItem {
  question: string;
  clientConcern: string;
  solutionTitle: string;
  solutionBody: string;
  proofTag: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const SITE_CONFIG = {
  name: SITE.name,
  url: SITE.url,
  founder: SITE.founder,
  oneLiner:
    "Evamore Technologies builds fast, mobile-first websites and instant quote flows for roofers and local service contractors across the US & Canada. Transparent pricing: $0 down + $175/month or one-time builds from $950.",
  footerOneLiner:
    "Fast, mobile-first websites and instant quote flows for roofers and local service contractors across the US & Canada.",
  email: SITE.email,
  bookingUrl: SITE.bookingUrl,
  hours: SITE.hours,
  copyright:
    "© 2026 Evamore Technologies. High-converting websites for US & Canadian service contractors.",
  industries: [
    { name: "Roofing", icon: "roof" },
    { name: "HVAC", icon: "hvac" },
    { name: "Plumbing", icon: "plumbing" },
    { name: "Tree Removal", icon: "tree" },
    { name: "Concrete", icon: "concrete" },
    { name: "Fencing", icon: "fencing" },
    { name: "Storm Restoration", icon: "renovation" },
    { name: "Home Remodeling", icon: "remodeling" },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    title: "Mobile-First Contractor Websites",
    shortTitle: "Mobile-First Contractor Websites",
    summary:
      "Built so homeowners with an urgent repair call you instead of hitting Back, loading under 1.5 seconds on mobile with prominent tap-to-call buttons.",
    deliverables: [
      "Sub-1.5 second mobile load speeds engineered on React & Next.js",
      "Sticky tap-to-call dispatch & 30-second estimate form above the fold",
      "5 revenue-focused pages: Home, Services, About, Contact & Service-Area page",
    ],
    metricLabel: "Typical Launch Window",
    metricValue: "5-10 Business Days",
    previewType: "website",
  },
  {
    id: "local-seo",
    title: "Instant Quote & Google Business Alignment",
    shortTitle: "Instant Quote & Google Business Alignment",
    summary:
      "Captures homeowner job details 24/7 with fast quote forms, real-time phone alerts, and clean Google Business Profile alignment for local map rankings.",
    deliverables: [
      "Instant quote & ZIP-code estimate capture wired to real-time alerts",
      "Automatic Day 2 & Day 5 polite follow-ups for unanswered quotes",
      "Google Business Profile alignment & ProfessionalService / LocalBusiness schema",
    ],
    metricLabel: "Search & Conversion",
    metricValue: "High-Intent Local Search & Lead Capture",
    previewType: "seo",
  },
  {
    id: "quote-followup",
    title: "Broken & Outdated Site Overhauls",
    shortTitle: "Broken & Outdated Site Overhauls",
    summary:
      "Replaces slow, non-HTTPS, or dead-link websites with a modern conversion engine while keeping your domain authority and fixing mobile call flow.",
    deliverables: [
      "Replaces bloated templates, broken contact forms, and non-HTTPS warnings",
      "Clean 301 redirects, canonical URLs, and Core Web Vitals speed fixes",
      "Zero-downtime launch with 100% ownership on one-time builds",
    ],
    metricLabel: "Mobile Speed Target",
    metricValue: "Under 1.5s Mobile Load",
    previewType: "followup",
  },
  {
    id: "care-plan",
    title: "Managed Care, Hosting & Custom Portals",
    shortTitle: "Managed Care, Hosting & Custom Portals",
    summary: `Backed by real production portals and flexible plans: ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} all-inclusive, or ${PRICING.oneTimeBuild.startingDisplay} one-time with an optional ${PRICING.carePlan.display} Care Plan.`,
    deliverables: [
      "Custom React / Next.js portals, intake systems, and lead databases",
      `Included in ${PRICING.monthlyPlan.monthlyDisplay} plan or optional ${PRICING.carePlan.display} Care Plan on one-time builds`,
      "Managed hosting, SSL security, unlimited edits, and direct founder support",
    ],
    metricLabel: "Optional Care Plan",
    metricValue: PRICING.carePlan.display,
    previewType: "care",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "We audit what's costing you calls.",
    description:
      "We pinpoint slow mobile loads, buried contact paths, and broken forms losing estimate calls.",
    caption: "Step 1 · Pinpointing slow loads, buried call buttons, and lost-lead gaps",
    tag: "Plain-Language Audit",
    highlights: [
      "Under-1.5s mobile speed & click-to-call check",
      "Google Business Profile & local search visibility review",
      "Quote form & estimate friction breakdown",
    ],
  },
  {
    step: "02",
    title: "You see a live working preview first.",
    description:
      "We build a custom working demo for your business before you pay a dime.",
    caption: "Step 2 · Preview-first build reviewed directly with the owner",
    tag: "Preview-First Guarantee",
    highlights: [
      "Custom working preview delivered before any payment",
      "Clear service pages written for roofers & local trades",
      `Choose ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} or ${PRICING.oneTimeBuild.startingDisplay} one-time`,
    ],
  },
  {
    step: "03",
    title: "Launch fast & capture quotes 24/7.",
    description:
      "Estimate requests hit your inbox immediately, and unanswered quotes get followed up automatically.",
    caption: "Step 3 · Instant lead alerts + automated Day 2 & Day 5 reminders",
    tag: "Zero Lost Estimates",
    highlights: [
      "Instant notification the moment a homeowner submits a quote",
      "Automatic Day 2 & Day 5 estimate follow-up sequence",
      "Direct ongoing updates and support from Kenny Saruni",
    ],
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    slug: "glamour-home-care",
    name: "Glamour Homecare Portal",
    leader: "Shavonnah",
    domain: "glamourhomecare.org",
    liveUrl: "https://www.glamourhomecare.org",
    screenshot: PUBLIC_IMAGES.glamourPortal.src,
    screenshotAlt: PUBLIC_IMAGES.glamourPortal.alt,
    screenshotWidth: PUBLIC_IMAGES.glamourPortal.width,
    screenshotHeight: PUBLIC_IMAGES.glamourPortal.height,
    screenshotFit: "contain-light",
    businessType: "Home Care & HIPAA-Compliant Staff Portal",
    oneLineResult:
      "Built the public care website and HIPAA-compliant staff portal at glamourhomecare.org, streamlining caregiver login and family consultation capture on mobile.",
    problem:
      "Families searching for trustworthy in-home care on mobile needed immediate clarity and zero-friction consultation booking, while staff needed a secure, dedicated sign-in portal.",
    whatWeDid: [
      "Built a HIPAA-compliant staff portal with dedicated role-based authentication and clean mobile ergonomics",
      "Engineered public service pages with one-tap consultation capture above the fold",
      "Optimized Core Web Vitals for fast cellular load speeds and reliable HTTPS delivery",
    ],
    resultMetric: "HIPAA-Compliant Staff Portal",
    resultDetail: "Launched at glamourhomecare.org for Shavonnah's care team",
    tags: ["Care Services", "HIPAA Staff Portal", "Automated Lead Capture"],
    accentTone: "orange",
  },
  {
    slug: "wealth-code-collective",
    name: "The Wealth Code Collective",
    leader: "Lavie Pittmann",
    domain: "thewealthcodecollective.com",
    liveUrl: "https://thewealthcodecollective.com",
    screenshot: PUBLIC_IMAGES.wealthCode.src,
    screenshotAlt: PUBLIC_IMAGES.wealthCode.alt,
    screenshotWidth: PUBLIC_IMAGES.wealthCode.width,
    screenshotHeight: PUBLIC_IMAGES.wealthCode.height,
    screenshotFit: "cover-top",
    businessType: "Financial Advisory & Consulting Platform",
    oneLineResult:
      "High-trust editorial web platform with an interactive wealth assessment funnel and direct strategy-call booking built for Lavie Pittmann.",
    problem:
      "Prospective advisory clients needed a fast, authoritative platform that communicated generational wealth programs in seconds and converted visitors into booked strategy calls.",
    whatWeDid: [
      "Designed and built an editorial flagship with clear pathways for families, business owners, and diagnostic assessments",
      "Wired automated inquiry lead capture and instant strategy-call booking flows",
      "Engineered sub-second navigation and crisp typography across desktop and mobile",
    ],
    resultMetric: "Assessment & Call Funnel",
    resultDetail: "Built with Lavie Pittmann to convert visitors into strategy calls",
    tags: ["Advisory Flagship", "Assessment Funnel", "Fast Load Speeds"],
    accentTone: "amber",
  },
  {
    slug: "macklemore-fashions",
    name: "Macklemore Fashions",
    domain: "Macklemore Fashion Boutique",
    screenshot: PUBLIC_IMAGES.macklemoreFashions.src,
    screenshotAlt: PUBLIC_IMAGES.macklemoreFashions.alt,
    screenshotWidth: PUBLIC_IMAGES.macklemoreFashions.width,
    screenshotHeight: PUBLIC_IMAGES.macklemoreFashions.height,
    screenshotFit: "cover-top",
    businessType: "Luxury Retail & Vendor E-Commerce Storefront",
    oneLineResult:
      "Cross-border African luxury e-commerce storefront connecting Toronto and Lagos with multi-currency browsing and vendor onboarding.",
    problem:
      "Mobile and international shoppers needed to browse high-resolution bespoke garment collections without heavy image lag while partner brands needed a clean onboarding path.",
    whatWeDid: [
      "Engineered responsive image delivery and structured category navigation across menswear, womenswear, and partner brands",
      "Built multi-currency storefront browsing and streamlined vendor partnership intake",
      "Optimized layout hierarchy so shoppers reach product pages and checkout in two taps",
    ],
    resultMetric: "Multi-Currency E-Commerce",
    resultDetail: "Toronto & Lagos retail storefront engineered with Next.js",
    tags: ["Next.js Storefront", "Multi-Currency", "Vendor Onboarding"],
    accentTone: "zinc",
  },
  {
    slug: "neurosense-africa",
    name: "NeuroSense Africa",
    domain: "neurosenseafrica.com",
    liveUrl: "https://www.neurosenseafrica.com",
    screenshot: PUBLIC_IMAGES.neurosenseAfrica.src,
    screenshotAlt: PUBLIC_IMAGES.neurosenseAfrica.alt,
    screenshotWidth: PUBLIC_IMAGES.neurosenseAfrica.width,
    screenshotHeight: PUBLIC_IMAGES.neurosenseAfrica.height,
    screenshotFit: "cover-top",
    businessType: "Adaptive Learning & Developmental Screening Platform",
    oneLineResult:
      "AI-enabled developmental screening and learning support web platform at neurosenseafrica.com with instant screening entry and school demo booking.",
    problem:
      "Schools, educators, and families needed an accessible, credible web platform to understand developmental screening tools and launch a free screening immediately on any device.",
    whatWeDid: [
      "Engineered a high-contrast, accessible interface built for rapid comprehension by parents and educators",
      "Built direct Assessment Centre entry, Resource Library navigation, and Book a Demo conversion flows",
      "Optimized Core Web Vitals for fast cellular loading across variable network conditions",
    ],
    resultMetric: "Instant Screening Entry",
    resultDetail: "Live at neurosenseafrica.com with fast mobile response",
    tags: ["Clinical & EdTech", "Fast Load Speeds", "Demo & Screening Flow"],
    accentTone: "orange",
  },
  {
    slug: "macklemore-solutions",
    name: "Macklemore Solutions",
    domain: "Macklemore Solutions",
    screenshot: PUBLIC_IMAGES.macklemoreSolutions.src,
    screenshotAlt: PUBLIC_IMAGES.macklemoreSolutions.alt,
    screenshotWidth: PUBLIC_IMAGES.macklemoreSolutions.width,
    screenshotHeight: PUBLIC_IMAGES.macklemoreSolutions.height,
    screenshotFit: "cover-top",
    businessType: "B2B AI & Automation Systems Flagship",
    oneLineResult:
      "Conversion-focused B2B service website engineered around clear service breakdowns, industry case studies, and immediate demo/call booking.",
    problem:
      "B2B buyers evaluating automation infrastructure needed clear plain-English positioning above the fold and an effortless way to request a demo or book a call without digging through menus.",
    whatWeDid: [
      "Structured above-the-fold positioning with dual high-contrast actions (Request a Demo & Book a Call)",
      "Organized Services, Industries, and Case Studies navigation for fast decision-maker scanning",
      "Built responsive React/Next.js architecture for instant page loads and clean SEO indexing",
    ],
    resultMetric: "B2B Lead & Demo Engine",
    resultDetail: "Showcases Evamore's conversion-first service architecture",
    tags: ["B2B Service Site", "Demo Capture", "Next.js Architecture"],
    accentTone: "orange",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    company: "The Wealth Code Collective",
    domain: "Headed by Lavie Pittmann",
    leader: "Lavie Pittmann",
    role: "Founder, The Wealth Code Collective",
    category: "Consulting & Client Acquisition",
    quote:
      "Evamore took our vision and turned it into a fast, clean website that explains what we do in seconds. Clients can reach out without friction, and the process was straightforward from mockup to launch.",
    highlightMetric: "Clear Value & Fast Launch",
    initials: "LP",
  },
  {
    company: "Glamour Home Care",
    domain: "glamourhomecare.org",
    leader: "Shavonnah",
    role: "Director, Glamour Home Care",
    category: "Home Care & Health Services",
    quote:
      "Families looking for home care need to trust us right away from their phones. Kenny made the entire process plain, delivered our mockup first, and built a site at glamourhomecare.org that makes inquiries simple.",
    highlightMetric: "Built for Mobile Families",
    initials: "SH",
  },
  {
    company: "NeuroSense Africa",
    domain: "neurosenseafrica.com",
    leader: "NeuroSense Africa Team",
    role: "Clinical & Operations Lead, NeuroSense Africa",
    category: "Health & Clinical Platform",
    quote:
      "We needed a site that looked credible, loaded quickly on every device, and made it easy for partners and families to connect with us. Evamore delivered exactly what was promised with zero buzzwords.",
    highlightMetric: "Fast Clinical Credibility",
    initials: "NS",
  },
];

export const CLIENT_QUESTIONS: ClientQuestionItem[] = [
  {
    question: "What happens when a quote request comes in while I'm on a roof or job site?",
    clientConcern:
      "78% of local homeowners book the first contractor who replies. Waiting until 7 PM costs you the job.",
    solutionTitle: "Instant Alert + Day 2 & 5 Auto-Follow-Up",
    solutionBody:
      "The second a homeowner submits your quote form, an alert hits your inbox. Unanswered estimates can get a polite automatic reminder after 2 and 5 days.",
    proofTag: "Zero Lost Estimates",
  },
  {
    question: "Will I have to write pages of website copy myself?",
    clientConcern:
      "Busy contractors and local business owners don't have spare evenings to write 10 pages of marketing text.",
    solutionTitle: "We Write Plain-Language Service Pages For You",
    solutionBody:
      "Tell us what services you offer and the cities or ZIP codes you cover. We write clear, revenue-focused pages for every service with zero homework for you.",
    proofTag: "Done-For-You Copy",
  },
  {
    question: "How does pricing work — monthly or one-time?",
    clientConcern:
      "Contractors shouldn't have to book a sales call just to find out whether a website fits their budget.",
    solutionTitle: `${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} OR ${PRICING.oneTimeBuild.startingDisplay} One-Time`,
    solutionBody: `Pick Option A (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay}, ${PRICING.monthlyPlan.minimumTerm}) for an all-inclusive site with hosting and unlimited edits, or Option B (${PRICING.oneTimeBuild.startingDisplay} one-time build) for 100% ownership with an optional ${PRICING.carePlan.display} care & hosting plan.`,
    proofTag: "Transparent Pricing",
  },
  {
    question: "How do I know if the website is actually paying for itself?",
    clientConcern:
      "20-page SEO PDFs full of 'impressions' and 'bounce rates' don't pay your crew.",
    solutionTitle: "Measured in Quote Requests & Booked Jobs",
    solutionBody:
      "We structure your site around fast mobile loads, click-to-call buttons, and Google Business Profile alignment so every inquiry is easy to track.",
    proofTag: "Honest Numbers",
  },
  {
    question: "What if I don't like the site before paying?",
    clientConcern:
      "Paying upfront without seeing what your business will look like feels risky.",
    solutionTitle: "Preview-First Guarantee Before You Pay a Dime",
    solutionBody:
      "We build a live, custom working preview for your business before any payment is due. You approve the real design on your own phone first.",
    proofTag: "Preview-First Guarantee",
  },
  {
    question: "Who actually builds my website and answers if I need a quick update?",
    clientConcern:
      "Getting passed to junior account managers or slow ticket queues wastes your time.",
    solutionTitle: `Direct Execution with Founder ${SITE.founder}`,
    solutionBody: `You work directly with founder ${SITE.founder} on ${SITE.hours} with no middlemen and zero bloated agency overhead.`,
    proofTag: "Mon-Fri · EST",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is Evamore Technologies (evamoretechnologies.com) and what do you do?",
    answer: `Evamore Technologies (online at evamoretechnologies.com) is a web design and development studio founded by ${SITE.founder}. We build fast, mobile-first React & Next.js websites, click-to-call dispatch flows, and quote capture systems for roofers and local service contractors across the US & Canada.`,
  },
  {
    question: "Who do you work with?",
    answer:
      "Roofing companies, storm restoration crews, HVAC and plumbing contractors, remodelers, electrical and landscaping trades, and local service businesses across the US & Canada.",
  },
  {
    question: "Who builds and supports my website?",
    answer: `You work directly with founder ${SITE.founder} with no middlemen or account-manager handoffs. All inquiries, site previews, and updates are handled Monday-Friday, 9:00 AM - 5:00 PM EST.`,
  },
  {
    question: "How fast can my new website launch?",
    answer:
      "Most contractor websites launch in 5-10 business days after you approve your free live working preview.",
  },
  {
    question: "How much does a contractor website cost?",
    answer: `We offer two transparent options: Option A — Zero-Down Monthly Plan at ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} (${PRICING.monthlyPlan.minimumTerm}, includes design, build, hosting, unlimited edits, and support), or Option B — One-Time Build starting ${PRICING.oneTimeBuild.startingDisplay} with an optional ${PRICING.carePlan.display} care & hosting plan.`,
  },
  {
    question: "Do I own the site?",
    answer: `On Option B (One-Time Build, ${PRICING.oneTimeBuild.startingDisplay}), upon final payment you own 100% of your website code, content, and domain with zero mandatory monthly retainers. Option A (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay}) bundles design, hosting, and unlimited edits under a ${PRICING.monthlyPlan.minimumTerm}.`,
  },
  {
    question: "What if I want to see how it looks before paying anything?",
    answer:
      "Every project starts with our Preview-First Guarantee: we build a live, custom working demo for your business before you pay a dime.",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: "5-reasons-customers-leave-your-website-before-calling",
    title: "5 reasons customers leave your website before calling",
    category: "Conversion & Mobile UX",
    readTime: "3 min read",
    excerpt:
      "When a homeowner has a leaking roof or broken AC unit, small mobile roadblocks make them hit the Back button and call your competitor.",
    keyTakeaways: [
      "Phone numbers or quote buttons buried below the fold lose emergency estimate calls immediately.",
      "Slow 4+ second load times on cellular connections cause over half of mobile visitors to bounce.",
      "Hiding your service areas makes local homeowners wonder if you cover their ZIP code.",
    ],
    sections: [
      {
        heading: "1. Your contact action is trapped inside an image or footer",
        body: "Over 70% of local service searches happen on a smartphone. If a homeowner with an urgent leak has to pinch-and-zoom or hunt for a contact form, they will tap Back and call the next contractor on Google.",
      },
      {
        heading: "2. The site takes more than 1.5 seconds to load on cellular data",
        body: "Bloated page builders load dozens of unused scripts. We engineer every site with React and Next.js so your pages open under 1.5 seconds, even on weak cellular connections.",
      },
      {
        heading: "3. Unclear service areas and generic stock headlines",
        body: "Homeowners want to know two things in three seconds: what you fix and whether you cover their city or ZIP code. Plain headings like 'Storm Roof Repair & Replacement in Tampa Bay' beat vague slogans every time.",
      },
      {
        heading: "4. A 12-field contact form that feels like tax paperwork",
        body: "Keep quote capture focused on the essentials: Name, Business or Address, Email/Phone, and What You Need. The easier it is to submit, the more estimate requests you capture.",
      },
      {
        heading: "5. No confirmation that anyone received their request",
        body: "When a homeowner submits a quote request at 8 PM and gets silence, they keep calling competitors. An instant confirmation and real-time alert stops them from shopping around.",
      },
    ],
  },
  {
    slug: "how-fast-should-you-reply-to-a-quote-request",
    title: "How fast should you reply to a quote request?",
    category: "Quote Follow-Up Systems",
    readTime: "3 min read",
    excerpt:
      "Replying within 5 minutes vs. 5 hours changes your close rate dramatically, and what happens on Day 2 and Day 5 matters just as much.",
    keyTakeaways: [
      "Replying within the first hour makes you 7x more likely to qualify the lead.",
      "Nearly half of sent estimates go quiet simply because the homeowner got busy.",
      "Automated Day 2 and Day 5 check-ins recover jobs without awkward sales calls.",
    ],
    sections: [
      {
        heading: "The 15-Minute Window for Roofers & Local Contractors",
        body: "When a homeowner requests a roof estimate or HVAC repair quote, they usually open 2 or 3 tabs. An instant alert lets you reach back out while they still have their calendar open.",
      },
      {
        heading: "Why Sent Quotes Go Quiet (And How Day 2 & Day 5 Reminders Fix It)",
        body: "Most homeowners don't ignore your estimate because of price. They just got distracted by work or family. A polite automatic reminder at Day 2 ('Just checking if you had any questions about the estimate') and Day 5 brings your quote back to the top of their inbox.",
      },
      {
        heading: "One View for Every Open Quote",
        body: "Instead of digging through text messages and sticky notes, a clean quote database logs every incoming lead so nothing falls through the cracks.",
      },
    ],
  },
  {
    slug: "what-a-local-roofing-website-needs-to-rank-in-your-city",
    title: "What a local roofing website needs to rank in your city",
    category: "Local SEO & Google Maps",
    readTime: "4 min read",
    excerpt:
      "You don't need 50 blog posts to rank locally. You need clean service pages, matching Google Business Profile signals, and sub-1.5s mobile speed.",
    keyTakeaways: [
      "One dedicated page per core service beats cramming everything onto a single bullet list.",
      "Your business name, service areas, and contact info must match identically across your site and Google profile.",
      "Structured FAQ and ProfessionalService / LocalBusiness schema help Google understand your coverage area.",
    ],
    sections: [
      {
        heading: "Separate Pages for Separate Searches",
        body: "Someone searching 'hurricane shingle roof replacement' has a different need than someone searching 'emergency flat roof leak repair'. Dedicated service pages let Google match the exact page to the homeowner's search.",
      },
      {
        heading: "Connecting Your Website to Your Google Business Profile",
        body: "Your Google Business Profile drives the majority of local map calls. Linking it to a fast website with matching service categories and city headings strengthens both your map pack and organic ranking.",
      },
      {
        heading: "Structured Data for Search & AI Readability",
        body: "Every Evamore site includes ProfessionalService, Service, and FAQPage schema out of the box so search engines immediately index your services, pricing clarity, and local service areas.",
      },
    ],
  },
];
