import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedUnderline } from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TrackedLink } from "@/components/TrackedLink";
import { SITE_CONFIG } from "@/lib/site-data";
import { PRICING, PUBLIC_IMAGES, SITE } from "@/src/config/site";

export const metadata: Metadata = {
  title: "About Kenny Saruni — Web Designer for Contractors",
  description: `Work directly with founder ${SITE.founder}. Zero middlemen, transparent pricing (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} or ${PRICING.oneTimeBuild.startingDisplay}), and a live working preview before you pay a dime.`,
  alternates: {
    canonical: `${SITE.url}/about`,
  },
};

const VALUES = [
  {
    step: "01",
    title: "Plain language",
    body: "No agency buzzwords or 30-page decks. We tell you exactly what is costing your business phone calls and quote requests, and how we fix it in plain English.",
    label: "Clear Copy",
  },
  {
    step: "02",
    title: "Fast sites",
    body: "Engineered with React 19 and Next.js App Router instead of bloated templates so pages open under 1.5s on cellular connections when homeowners search for help.",
    label: "Next.js Speed",
  },
  {
    step: "03",
    title: "Honest pricing & numbers",
    body: `No hidden agency retainers. Pick ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} or ${PRICING.oneTimeBuild.startingDisplay} one-time, and measure success in quote requests and booked jobs.`,
    label: "Transparent ROI",
  },
];

const DELIVERY_PROCESS_PHASES = [
  {
    phase: "Phase 01",
    timeline: "Day 1",
    title: "Conversion & Local Search Audit",
    description:
      "Before proposing a redesign, we inspect your existing website and Google Business Profile from a mobile customer's perspective. We check cellular load speed, click-to-call visibility, and where quote requests currently get delayed or lost.",
    deliverable: "Plain-language breakdown of what is costing you leads",
  },
  {
    phase: "Phase 02",
    timeline: "Preview-First Guarantee",
    title: "Live Working Site Preview ($0 Upfront)",
    description: `You should never have to pay thousands upfront and hope you like what an agency builds. Founder ${SITE.founder} designs and ships a live, custom working preview tailored to your trade and city before any payment is due.`,
    deliverable: "Live working demo built for your business before any deposit",
  },
  {
    phase: "Phase 03",
    timeline: "5-10 Business Days",
    title: "Full-Stack Next.js Build & Quote Capture",
    description:
      "Once you approve the live preview, we complete your production pages in React and Next.js for under-1.5s mobile load speeds, write revenue-focused service copy, and wire your quote capture directly to instant notifications.",
    deliverable: "Production website + instant quote capture pipeline",
  },
  {
    phase: "Phase 04",
    timeline: "Launch & Ongoing",
    title: "Live Launch & Simple Plan Options",
    description: `Go live on your custom domain with HTTPS security and Google search indexing. Stay on our all-inclusive ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} plan (${PRICING.monthlyPlan.minimumTerm}) or own your ${PRICING.oneTimeBuild.startingDisplay} one-time build 100% with an optional ${PRICING.carePlan.display} care & hosting plan.`,
    deliverable: "Fast live site + ongoing support directly with Kenny",
  },
];

export default function AboutPage() {
  const aboutStructuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.name}`,
    url: `${SITE.url}/about`,
    mainEntity: {
      "@type": "ProfessionalService",
      name: SITE.name,
      url: SITE.url,
      description: SITE_CONFIG.oneLiner,
      founder: {
        "@type": "Person",
        name: SITE.founder,
        jobTitle: SITE.founderRole,
        image: `${SITE.url}/evamore-founder-portrait.webp`,
        knowsAbout: [
          "Next.js App Router",
          "React & TypeScript",
          "PostgreSQL & Prisma ORM",
          "Technical Local SEO",
          "Contractor Quote Capture Systems",
        ],
      },
    },
  };

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. ABOUT HERO */}
      <section className="bg-[var(--bg-peach)] pb-20 pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Direct Founder-Led Studio
              </p>
              <h1 className="om-h1 mt-3 text-[40px] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
                One Developer Answers <br />
                For{" "}
                <span className="relative inline-block">
                  Every Project.
                  <AnimatedUnderline />
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal
              variant="right"
              delay={120}
              className="lg:col-span-5 lg:pl-6"
            >
              <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                {SITE.name} is a web and lead-generation studio run directly by{" "}
                {SITE.founder}. We build fast, mobile-first sites and instant
                quote flows for roofers and local service contractors across the{" "}
                {SITE.serviceArea}, with zero middlemen and {SITE.hours} support.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <TrackedLink
                  href="/contact"
                  intentAction="cta_request_quote"
                  intentMeta={{ placement: "about_hero" }}
                  className="om-btn-primary"
                >
                  <span>Request a Quote</span>
                  <CircledArrow className="h-4 w-4" />
                </TrackedLink>
                <Link href="/work" className="om-btn-soft">
                  <span>View Client Work</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Warm Human Editorial Showcase */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <ScrollReveal
              variant="left"
              delay={140}
              className="group relative aspect-[16/9] overflow-hidden rounded-[26px] border border-[var(--divider-line)] bg-[#141416] lg:col-span-7"
            >
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=760&q=80"
                alt="Direct collaboration with US and Canadian contractors and business owners"
                width={760}
                height={428}
                fetchPriority="high"
                decoding="async"
                className="om-lens-img h-full w-full object-cover"
              />
            </ScrollReveal>

            <ScrollReveal
              variant="right"
              delay={240}
              className="lg:col-span-5 flex flex-col justify-between gap-6"
            >
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col justify-between rounded-[26px] bg-[#00B64F] p-6 text-white shadow-lg shadow-[#00B64F]/25">
                  <span className="text-xs font-medium text-white/85">
                    Turnaround
                  </span>
                  <div className="mt-4">
                    <p className="text-3xl font-medium tracking-tight text-white">
                      5-10
                    </p>
                    <p className="mt-1 text-xs text-white/90">
                      Business Days Build
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[26px] bg-[#141416] p-6 text-white">
                  <span className="text-xs font-medium text-[#FF6B00]">
                    Schedule
                  </span>
                  <div className="mt-4">
                    <p className="text-3xl font-medium tracking-tight text-white">
                      EST
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Mon-Fri Eastern Hours
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[26px] border border-[var(--divider-line)] bg-[#141416]">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=640&q=80"
                  alt="Full-stack web development workstation"
                  width={640}
                  height={360}
                  decoding="async"
                  className="om-lens-img h-full w-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. MEET OUR DEVELOPER & FOUNDER */}
      <section className="mx-auto max-w-[1180px] px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="om-floating-card rounded-[32px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Column: Real Founder Portrait + Technical Credentials */}
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-6">
              <div className="mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-[28px] border border-[var(--divider-line)] bg-[#141416]">
                <img
                  src={PUBLIC_IMAGES.founderPortrait.src}
                  alt={PUBLIC_IMAGES.founderPortrait.alt}
                  width={PUBLIC_IMAGES.founderPortrait.width}
                  height={PUBLIC_IMAGES.founderPortrait.height}
                  loading="lazy"
                  decoding="async"
                  className="om-lens-img h-full w-full object-cover object-top"
                />
              </div>

              <div className="rounded-[24px] bg-[var(--bg-peach)] p-5 border border-[var(--divider-line)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  {SITE.founder} · Engineering Stack
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-[1.55] text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B64F]" />
                    <span>
                      <strong className="font-medium text-[var(--text-primary)]">
                        Full-Stack Web Engineering:
                      </strong>{" "}
                      React 19, Next.js App Router, TypeScript, Tailwind CSS,
                      Node.js, and PostgreSQL / Prisma ORM.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B64F]" />
                    <span>
                      <strong className="font-medium text-[var(--text-primary)]">
                        Search &amp; Conversion Architecture:
                      </strong>{" "}
                      Core Web Vitals optimization, Google Business Profile
                      alignment, and Schema.org JSON-LD markup.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B64F]" />
                    <span>
                      <strong className="font-medium text-[var(--text-primary)]">
                        Production Track Record:
                      </strong>{" "}
                      Shipped portals and business websites including Glamour
                      Homecare, The Wealth Code Collective, Macklemore Fashions,
                      NeuroSense Africa, and Macklemore Solutions.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Right Column: Buyer-Focused Founder Story */}
            <ScrollReveal
              variant="right"
              delay={120}
              className="lg:col-span-7 space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Meet Founder {SITE.founder}
              </p>

              <h2 className="om-h2 text-[32px] text-[var(--text-primary)] sm:text-[42px]">
                I Personally Build &amp;{" "}
                <span className="relative inline-block">
                  Look After
                  <AnimatedUnderline />
                </span>{" "}
                Every Project.
              </h2>

              <p className="text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                When you hire a traditional agency, your project is sold by a
                salesperson and handed off to junior account managers or bloated
                monthly retainers. At {SITE.name}, you work directly with
                founder{" "}
                <strong className="font-medium text-[var(--text-primary)]">
                  {SITE.founder}
                </strong>
                , with no middlemen and zero agency fluff. I personally audit
                your current site, build a live working preview for your
                business before any payment is due, write the production code,
                and wire your quote capture system from start to finish.
              </p>

              <p className="text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                Across real production builds — from HIPAA-compliant care
                portals like{" "}
                <strong className="font-medium text-[var(--text-primary)]">
                  Glamour Homecare (glamourhomecare.org)
                </strong>{" "}
                and advisory flagships like{" "}
                <strong className="font-medium text-[var(--text-primary)]">
                  The Wealth Code Collective
                </strong>{" "}
                to{" "}
                <strong className="font-medium text-[var(--text-primary)]">
                  NeuroSense Africa (neurosenseafrica.com)
                </strong>{" "}
                — every project solves the same core problem: making sure busy
                customers on phones trust you in seconds and get in touch
                without friction.
              </p>

              <div className="grid grid-cols-1 gap-3 border-t border-[var(--divider-line)] pt-5 sm:grid-cols-3">
                <div className="rounded-2xl bg-[var(--bg-peach)] px-4 py-3">
                  <p className="text-xs font-semibold text-[#FF6B00]">
                    Preview First
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                    Live working demo before paying a dime
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-peach)] px-4 py-3">
                  <p className="text-xs font-semibold text-[#00B64F]">
                    Mon-Fri · EST
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                    9:00 AM - 5:00 PM direct founder support
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-peach)] px-4 py-3">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Clear Pricing
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                    {PRICING.monthlyPlan.upfrontDisplay} +{" "}
                    {PRICING.monthlyPlan.monthlyDisplay} or{" "}
                    {PRICING.oneTimeBuild.startingDisplay}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/contact" className="om-btn-primary">
                  <span>Request a Quote</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
                <Link href="/pricing" className="om-btn-soft">
                  <span>See Transparent Pricing</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & THREE RULES WE BUILD BY */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Our Mission &amp; Rules
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
              Why Evamore Exists &amp; Three Rules We Build By.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="right" delay={120} className="lg:col-span-6">
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Help skilled US &amp; Canadian contractors stop losing high-value
              jobs to competitors who simply have faster websites and simpler
              quote forms.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUES.map((val, idx) => (
            <ScrollReveal
              key={val.title}
              variant="zoom"
              delay={idx * 100}
              className="om-floating-card rounded-[26px] p-7 space-y-3"
            >
              <div className="flex items-baseline justify-between border-b border-[var(--divider-line)] pb-3">
                <span className="text-2xl font-medium text-[#FF6B00]">
                  {val.step}
                </span>
                <span className="text-xs font-medium text-[#00B64F]">
                  {val.label}
                </span>
              </div>
              <h3 className="text-xl font-medium text-[var(--text-primary)]">
                {val.title}
              </h3>
              <p className="text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
                {val.body}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. OUR 4-PHASE ENGINEERING & DELIVERY PROCESS */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Delivery Process
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
                From Free Mockup To Live Lead Capture.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={120} className="lg:col-span-5">
              <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                Four clear steps on every project so you always know what is
                happening, what it costs, and when your site goes live.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DELIVERY_PROCESS_PHASES.map((item, idx) => (
              <ScrollReveal
                key={item.phase}
                variant={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 90}
                className="om-floating-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--divider-line)] pb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#00B64F]">
                      {item.phase}
                    </span>
                    <span className="text-xs font-medium text-[#FF6B00]">
                      {item.timeline}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--divider-line)] pt-4 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    Milestone Output:
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {item.deliverable}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal
            variant="zoom"
            delay={200}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/contact" className="om-btn-primary">
              <span>Request a Free Quote</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
            <Link href="/services" className="om-btn-soft">
              <span>Explore Services</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
