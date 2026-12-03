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
  domain?: string;
  liveUrl?: string;
  logoUrl?: string;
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
  avatarUrl: string;
  logoUrl?: string;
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
  name: "Evamore Technologies",
  founder: "Kenny Latimore",
  oneLiner:
    "Evamore Technologies builds fast, mobile-first websites and instant quote flows for roofers and local service contractors across the US & Canada. Launched in days, with a working preview before you pay a dime.",
  footerOneLiner:
    "Fast, mobile-first websites and instant quote flows for roofers and local service contractors across the US & Canada.",
  email: "kenny@evamoretechnologies.com",
  bookingUrl: "https://calendar.app.google/EJ7qkMBJ6T8XGxJB6",
  hours: "Mon-Fri, 9:00 AM - 5:00 PM EST",
  copyright:
    "© 2026 Evamore Technologies. High-converting websites for US & Canadian service contractors.",
  industries: [
    { name: "Roofing", icon: "roof" },
    { name: "HVAC", icon: "hvac" },
    { name: "Plumbing", icon: "plumbing" },
    { name: "Storm Restoration", icon: "renovation" },
    { name: "Home Remodeling", icon: "dental" },
    { name: "Electrical", icon: "electrical" },
    { name: "Landscaping", icon: "landscaping" },
    { name: "Local Clinics", icon: "chiro" },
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
    title: "Instant Quote & ZIP-Code Estimators",
    shortTitle: "Instant Quote & ZIP-Code Estimators",
    summary:
      "Captures homeowner job details 24/7 with instant ZIP-code estimators, real-time phone alerts, and automatic Day 2 and Day 5 follow-up.",
    deliverables: [
      "Instant ZIP-code quote & estimate capture wired to real-time alerts",
      "Automatic Day 2 & Day 5 polite follow-ups for unanswered quotes",
      "High-intent local search structure & LocalBusiness JSON-LD schema",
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
      "Zero-downtime launch with 100% ownership of your code and domain",
    ],
    metricLabel: "Mobile Speed Target",
    metricValue: "Under 1.5s Mobile Load",
    previewType: "followup",
  },
  {
    id: "care-plan",
    title: "Full-Stack Custom Web Portals & Funnels",
    shortTitle: "Full-Stack Custom Web Portals & Funnels",
    summary:
      "Backed by real production builds with custom client portals, booking funnels, and an optional $150 USD/month Care Plan for hosting and ROI tracking.",
    deliverables: [
      "Custom React / Next.js portals, intake systems, and lead databases",
      "Optional $150 USD/month Care Plan for managed hosting, SSL & same-week edits",
      "Plain one-line monthly report: Leads in · Quotes sent · Jobs booked",
    ],
    metricLabel: "Optional Care Plan",
    metricValue: "$150 USD / mo",
    previewType: "care",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "We audit what's costing you calls.",
    description:
      "We pinpoint slow mobile loads, buried phone numbers, and broken forms losing estimate calls.",
    caption: "Step 1 · Pinpointing slow loads, buried call buttons, and lost-lead gaps",
    tag: "Plain-Language Audit",
    highlights: [
      "Under-1.5s mobile speed & tap-to-call check",
      "High-intent local search visibility review",
      "Quote form & ZIP-code friction breakdown",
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
      "Custom working preview delivered before any deposit",
      "Clear service pages written for roofers & local trades",
      "50% to start full build, 50% only when ready to launch",
    ],
  },
  {
    step: "03",
    title: "Launch fast & capture quotes 24/7.",
    description:
      "Estimate requests hit your phone immediately, and unanswered quotes get followed up automatically.",
    caption: "Step 3 · Instant lead alerts + automated Day 2 & Day 5 reminders",
    tag: "Zero Lost Estimates",
    highlights: [
      "Instant notification the moment a homeowner submits a quote",
      "Automatic Day 2 & Day 5 estimate follow-up sequence",
      "One-line monthly tracking: leads, quotes, booked jobs",
    ],
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    slug: "armor-all-roofing",
    name: "Armor All Roofing: Tampa Bay Quote & Storm Estimate Site",
    domain: "preview.evamoretechnologies.com",
    liveUrl: "https://preview.evamoretechnologies.com/demo/armor-all-roofing",
    businessType: "Roofing & Storm Restoration · Live Preview",
    oneLineResult:
      "Mobile-first contractor landing page featuring tap-to-call emergency dispatch, hurricane-rated shingle & metal service breakdowns, and an instant Florida ZIP-code roof estimator.",
    problem:
      "Homeowners dealing with storm damage or urgent roof leaks search on mobile and abandon slow contractor websites that hide phone numbers behind generic contact forms.",
    whatWeDid: [
      "Built sticky tap-to-call emergency dispatch and above-the-fold estimate actions for mobile homeowners",
      "Structured hurricane-rated shingle, metal roofing, and storm restoration service breakdowns for fast scanning",
      "Engineered an instant Florida ZIP-code roof estimator to capture qualified estimate details 24/7",
    ],
    resultMetric: "Roofing & Storm Restoration · Live Preview",
    resultDetail:
      "Live interactive preview at preview.evamoretechnologies.com/demo/armor-all-roofing",
    tags: ["Roofing & Storm Restoration", "Live Preview", "ZIP-Code Estimator"],
    accentTone: "orange",
  },
  {
    slug: "glamour-home-care",
    name: "Glamour Home Care",
    leader: "Shavonnah",
    domain: "glamourhomecare.org",
    logoUrl: "https://www.glamourhomecare.org/Website-Icon.png",
    businessType: "Home Care & Patient Support Services",
    oneLineResult:
      "HIPAA-conscious reliability, fast mobile load speeds, and automated family consultation lead capture at glamourhomecare.org.",
    problem:
      "Families searching for trustworthy in-home care on mobile needed immediate clarity on care programs, reliable HTTPS security, and a zero-friction way to request a consultation.",
    whatWeDid: [
      "Engineered dedicated service pages with HIPAA-conscious intake reliability and clean mobile navigation",
      "Placed one-tap call triggers and automated consultation lead capture above the fold",
      "Optimized Core Web Vitals for fast cellular load speeds and local search visibility",
    ],
    resultMetric: "Fast Mobile Lead Capture",
    resultDetail: "Launched at glamourhomecare.org for Shavonnah's care team",
    tags: ["Care Services", "HIPAA-Conscious Intake", "Automated Lead Capture"],
    accentTone: "orange",
  },
  {
    slug: "wealth-code-collective",
    name: "The Wealth Code Collective",
    leader: "Lavie Pittmann",
    domain: "The Wealth Code Collective",
    logoUrl: "https://thewealthcodecollective.com/images/lavie_portrait.jpg",
    businessType: "Financial Advisory & Consulting Collective",
    oneLineResult:
      "High-trust digital flagship with automated client lead capture and sub-second page transitions for Lavie Pittmann.",
    problem:
      "Prospective advisory clients needed a fast, authoritative platform that communicated program value immediately and converted visitors into booked consultations without friction.",
    whatWeDid: [
      "Built a conversion-focused layout with structured advisory program pathways",
      "Wired automated inquiry lead capture and instant confirmation workflows",
      "Optimized typography and mobile rendering for fast load speeds across every device",
    ],
    resultMetric: "Automated Client Funnel",
    resultDetail: "Built with Lavie Pittmann to convert visitors into consultations",
    tags: ["Consulting Platform", "Automated Lead Capture", "Fast Load Speeds"],
    accentTone: "amber",
  },
  {
    slug: "neurosense-africa",
    name: "NeuroSense Africa",
    domain: "neurosenseafrica.com",
    logoUrl: "https://www.neurosenseafrica.com/assets/Neurosciencelogo-BWzIUrUQ.svg",
    businessType: "Neuro-Health & Clinical Technology Platform",
    oneLineResult:
      "Clinical-grade reliability, fast mobile load speeds, and streamlined patient and partner inquiry capture at neurosenseafrica.com.",
    problem:
      "Communicating specialized clinical and neurological health services required plain-language structure, reliable security, and instant mobile loading across variable networks.",
    whatWeDid: [
      "Engineered a high-contrast, accessible clinical interface built for trust and reliability",
      "Structured specialist programs and direct inquiry routing for patients and partners",
      "Optimized Core Web Vitals for fast load speeds on both mobile and desktop",
    ],
    resultMetric: "Fast Clinical Platform",
    resultDetail: "Live at neurosenseafrica.com with fast mobile response",
    tags: ["Clinical & Health", "HIPAA-Grade Reliability", "Fast Load Speeds"],
    accentTone: "orange",
  },
  {
    slug: "moonika-fashion-house",
    name: "Moonika Fashion House",
    domain: "Studio Showcase Build",
    businessType: "Custom Retail & Booking Showcase",
    oneLineResult:
      "Sub-second visual catalog and two-tap automated booking request funnel engineered with Next.js.",
    problem:
      "Mobile visitors needed to browse visual collections without heavy image lag and submit custom fitting requests in under 30 seconds.",
    whatWeDid: [
      "Engineered responsive image delivery for fast, lag-free mobile browsing",
      "Wired direct booking and quote inquiry forms to instant lead alerts",
      "Simplified mobile navigation so customers reach booking actions in two taps",
    ],
    resultMetric: "Sub-Second Page Loads",
    resultDetail: "Showcases Evamore's React & Next.js speed architecture",
    tags: ["Next.js Architecture", "Fast Load Speeds", "Automated Lead Capture"],
    accentTone: "zinc",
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
    avatarUrl: "https://thewealthcodecollective.com/images/lavie_portrait.jpg",
    logoUrl: "https://thewealthcodecollective.com/images/lavie_portrait.jpg",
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
    avatarUrl: "https://www.glamourhomecare.org/Website-Icon.png",
    logoUrl: "https://www.glamourhomecare.org/Website-Icon.png",
  },
  {
    company: "NeuroSense Africa",
    domain: "neurosenseafrica.com",
    leader: "NeuroSense Africa Team",
    role: "Clinical & Operations Lead, NeuroSense Africa",
    category: "Health & Clinical Platform",
    quote:
      "We needed a site that looked credible, loaded quickly on every device, and made it easy for partners and patients to connect with us. Evamore delivered exactly what was promised with zero buzzwords.",
    highlightMetric: "Fast Clinical Credibility",
    avatarUrl: "https://www.neurosenseafrica.com/assets/Neurosciencelogo-BWzIUrUQ.svg",
    logoUrl: "https://www.neurosenseafrica.com/assets/Neurosciencelogo-BWzIUrUQ.svg",
  },
];

export const CLIENT_QUESTIONS: ClientQuestionItem[] = [
  {
    question: "What happens when a quote request comes in while I'm on a roof or job site?",
    clientConcern:
      "78% of local homeowners book the first contractor who replies. Waiting until 7 PM costs you the job.",
    solutionTitle: "Instant Phone Alert + Day 2 & 5 Auto-Follow-Up",
    solutionBody:
      "The second a homeowner submits your ZIP-code estimator or quote form, your phone gets an alert. Unanswered estimates get a polite automatic reminder after 2 and 5 days.",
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
    question: "Do I own the website, or am I locked into an agency retainer?",
    clientConcern:
      "Many agencies hold your domain and website hostage if you ever cancel their monthly plan.",
    solutionTitle: "100% Ownership of Code, Content & Domain",
    solutionBody:
      "One booked roof replacement or service job pays for the entire site, and you own it 100% with zero mandatory monthly retainers. Our $150 USD/month Care Plan is completely optional.",
    proofTag: "100% Client Owned",
  },
  {
    question: "How do I know if the website is actually paying for itself?",
    clientConcern:
      "20-page SEO PDFs full of 'impressions' and 'bounce rates' don't pay your crew.",
    solutionTitle: "One-Line Monthly ROI Report",
    solutionBody:
      "We track what matters and send a one-line monthly summary: Leads in · Quotes sent · Jobs booked.",
    proofTag: "Honest Numbers",
  },
  {
    question: "What if I don't like the site after paying a deposit?",
    clientConcern:
      "Paying thousands upfront without seeing what your business will look like feels risky.",
    solutionTitle: "Preview-First Guarantee Before You Pay a Dime",
    solutionBody:
      "We build a live, custom working preview for your business first before any payment is due. Once you approve it, billing is split 50% to complete the build and 50% only before launch.",
    proofTag: "Preview-First Guarantee",
  },
  {
    question: "Who actually builds my website and answers if I need a quick update?",
    clientConcern:
      "Getting passed to junior account managers or slow ticket queues wastes your time.",
    solutionTitle: "Direct Execution with Founder Kenny Latimore",
    solutionBody:
      "You work directly with founder Kenny Latimore on Mon-Fri Eastern business hours (9:00 AM - 5:00 PM EST) with no middlemen and zero bloated agency overhead.",
    proofTag: "Mon-Fri · EST",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is Evamore Technologies (evamoretechnologies.com) and what do you do?",
    answer:
      "Evamore Technologies (spelled E-V-A-M-O-R-E, online at www.evamoretechnologies.com) is a North American web and lead-generation studio founded by Kenny Latimore. We build fast, mobile-first React & Next.js websites, instant ZIP-code estimators, and automated quote follow-up systems for roofers and local service contractors across the US & Canada.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Roofing companies, storm restoration crews, HVAC and plumbing contractors, remodelers, electrical and landscaping trades, and local service businesses across the US & Canada.",
  },
  {
    question: "Who builds and supports my website?",
    answer:
      "You work directly with founder Kenny Latimore with no middlemen or account-manager handoffs. All calls, site previews, and support run Monday-Friday, 9:00 AM - 5:00 PM EST.",
  },
  {
    question: "How fast can my new website launch?",
    answer:
      "Most contractor websites launch in 5-10 business days after you approve your free live working preview.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Starter contractor sites begin at $1,500 USD, Growth systems (with ZIP-code quote capture and automated follow-up) begin at $2,500 USD, and our optional Care Plan is $150 USD/month.",
  },
  {
    question: "Do I own the site?",
    answer:
      "Yes. Upon final payment, you own 100% of your website code, content, and domain name with zero mandatory monthly retainers.",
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
      "Phone numbers that aren't tap-to-call on mobile lose emergency estimate calls immediately.",
      "Slow 4+ second load times on cellular connections cause over half of mobile visitors to bounce.",
      "Hiding your service areas makes local homeowners wonder if you cover their ZIP code.",
    ],
    sections: [
      {
        heading: "1. Your phone number is trapped inside an image or footer",
        body: "Over 70% of local service searches happen on a smartphone. If a homeowner with an urgent leak has to pinch-and-zoom or copy-paste your number, they will tap Back and call the next contractor on Google.",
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
        body: "Keep quote estimators focused on the essentials: Name, Phone/Email, Service Needed, and ZIP / Postal Code. The easier it is to submit, the more estimate requests you capture.",
      },
      {
        heading: "5. No confirmation that anyone received their request",
        body: "When a homeowner submits a quote request at 8 PM and gets silence, they keep calling competitors. An instant confirmation and real-time phone alert stops them from shopping around.",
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
        body: "When a homeowner requests a roof estimate or HVAC repair quote, they usually open 2 or 3 tabs. An instant alert to your phone lets you call back while they still have their calendar open.",
      },
      {
        heading: "Why Sent Quotes Go Quiet (And How Day 2 & Day 5 Reminders Fix It)",
        body: "Most homeowners don't ignore your estimate because of price. They just got distracted by work or family. A polite automatic reminder at Day 2 ('Just checking if you had any questions about the estimate') and Day 5 brings your quote back to the top of their inbox.",
      },
      {
        heading: "One View for Every Open Quote",
        body: "Instead of digging through text messages and sticky notes, our quote follow-up system logs every incoming lead, its status, and which reminders have fired.",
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
      "Your business name, service areas, and phone number must match identically across your site and Google profile.",
      "Structured FAQ and LocalBusiness schema help Google and AI search engines understand your coverage area.",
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
        body: "Every Evamore site includes LocalBusiness, Service, and FAQPage schema out of the box so search engines immediately index your services, pricing clarity, and local service areas.",
      },
    ],
  },
];

export const PRICING_TIERS = [
  {
    name: "Starter Site",
    price: "$1,500",
    currency: "USD",
    period: "one-time",
    badge: "5-Day Typical Launch",
    description:
      "One booked roof replacement or service job pays for the entire site, and you own it 100% with zero mandatory monthly retainers.",
    features: [
      "5 mobile-first pages (Home, Services, About, Contact + 1 Local Service-Area page)",
      "Under-1.5s mobile load speed, tap-to-call bar & instant quote form",
      "High-intent local SEO page titles, headings & Google Business Profile setup",
      "Organization, LocalBusiness & FAQPage structured schema markup",
      "100% ownership of code, content, and domain at launch",
    ],
    cta: "Get a Free Site Preview",
    highlighted: false,
  },
  {
    name: "Growth System",
    price: "$2,500",
    currency: "USD",
    period: "one-time",
    badge: "Most Popular · Website + Quote Engine",
    description:
      "Everything in Starter plus an instant ZIP-code estimator, real-time lead alerts, and automated quote follow-up so zero estimates go cold.",
    features: [
      "Everything included in the Starter 5-page contractor website package",
      "Instant ZIP-code quote estimator wired to real-time SMS & email alerts",
      "Automated Day 2 & Day 5 quote follow-up reminder sequence",
      "Single lead & estimate status tracker in one clean view",
      "Expanded service-area & call/quote conversion tracking setup",
    ],
    cta: "Get a Free Site Preview",
    highlighted: true,
  },
  {
    name: "Care Plan",
    price: "$150",
    currency: "USD",
    period: "/ month",
    badge: "Optional · Cancel Anytime",
    description:
      "Zero mandatory lock-in. Add worry-free cloud hosting, same-week edits, and a one-line monthly ROI report only if you want it.",
    features: [
      "High-speed managed hosting, HTTPS SSL & automated daily backups",
      "Same-week text, photo, or seasonal offer updates whenever you need",
      "Uptime monitoring & quote-form delivery verification",
      "One-line monthly ROI report: Leads in · Quotes sent · Jobs booked",
      "Direct support from Kenny Latimore (Mon-Fri · 9:00 AM - 5:00 PM EST)",
    ],
    cta: "Add Optional Care Plan",
    highlighted: false,
  },
];
