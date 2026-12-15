import type { Metadata } from "next";
import Link from "next/link";
import { CLIENT_PROJECTS, TESTIMONIALS } from "@/lib/site-data";
import { SITE } from "@/src/config/site";
import { AnimatedUnderline } from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Client Websites & Portfolio — Real Shipped Projects",
  description:
    "Explore real production websites and client portals built by Evamore Technologies, including Glamour Homecare Portal, The Wealth Code Collective, Macklemore Fashions, NeuroSense Africa, and Macklemore Solutions.",
  alternates: {
    canonical: `${SITE.url}/work`,
  },
};

const CASE_STUDY_DEEP_DIVES: Record<
  string,
  {
    problemNarrative: string;
    solutionNarrative: string;
    techStack: string[];
    outcomeNarrative: string;
  }
> = {
  "glamour-home-care": {
    problemNarrative:
      "Families searching for in-home patient care on mobile needed immediate clarity on care programs, while Shavonnah's team needed a secure, HIPAA-compliant staff portal for daily operations.",
    solutionNarrative:
      "Working directly with Shavonnah from a live preview, we built both the public care site and a dedicated HIPAA-compliant staff portal with clean authentication and mobile-first intake.",
    techStack: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "HIPAA-Compliant Portal",
      "Automated Lead Capture",
    ],
    outcomeNarrative:
      "Live at glamourhomecare.org with fast mobile load speeds, HIPAA-compliant staff sign-in, and streamlined family consultation capture.",
  },
  "wealth-code-collective": {
    problemNarrative:
      "Prospective financial advisory clients needed to understand Lavie Pittmann's generational wealth programs within seconds and book consultations without wading through slow corporate templates.",
    solutionNarrative:
      "We engineered a fast, conversion-focused editorial platform with an interactive wealth assessment pathway and direct strategy-call scheduling.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Wealth Assessment Funnel",
      "Sub-Second Navigation",
    ],
    outcomeNarrative:
      "Launched an authoritative digital flagship for Lavie Pittmann that guides visitors directly into assessments and booked strategy calls.",
  },
  "macklemore-fashions": {
    problemNarrative:
      "Cross-border luxury shoppers browsing between Toronto and Lagos abandon visual-heavy storefronts when product pages lag on mobile networks or hide partner/vendor paths.",
    solutionNarrative:
      "We built a responsive e-commerce storefront with structured collection navigation, multi-currency display, and dedicated partner brand onboarding.",
    techStack: [
      "Next.js App Router",
      "React 19",
      "Responsive Image Pipeline",
      "Tailwind CSS",
      "Multi-Currency Catalog",
    ],
    outcomeNarrative:
      "Delivers fast visual browsing across menswear, womenswear, and partner collections with two-tap access to product and vendor inquiries.",
  },
  "neurosense-africa": {
    problemNarrative:
      "Schools, educators, and families needed an accessible, credible web platform to understand AI-enabled developmental screening and start a free screening immediately on any device.",
    solutionNarrative:
      "We built a lightweight, high-contrast web platform with dedicated Assessment Centre and Resource Library navigation plus one-tap Book a Demo actions.",
    techStack: [
      "React & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Core Web Vitals Speed",
      "Accessible UI",
      "Technical SEO Schema",
    ],
    outcomeNarrative:
      "Live at neurosenseafrica.com with fast load speeds across every device and frictionless entry into developmental screening and school demos.",
  },
  "macklemore-solutions": {
    problemNarrative:
      "B2B decision-makers evaluating AI and automation infrastructure leave generic agency sites when services, industries, and demo actions aren't clear above the fold.",
    solutionNarrative:
      "We designed and built a clean B2B flagship with scannable Services and Case Studies pathways paired with persistent Request a Demo and Book a Call triggers.",
    techStack: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "B2B Demo Funnel",
    ],
    outcomeNarrative:
      "Establishes immediate credibility above the fold and routes qualified B2B prospects straight into demo and consultation bookings.",
  },
};

export default function WorkPage() {
  const workStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Evamore Technologies Client Case Studies & Website Portfolio",
    itemListElement: CLIENT_PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.name,
        description: `${project.oneLineResult} ${CASE_STUDY_DEEP_DIVES[project.slug]?.outcomeNarrative ?? ""}`,
      },
    })),
  };

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(workStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <ScrollReveal variant="left">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Real Shipped Projects
            </p>
            <h1 className="om-h1 mt-3 text-[42px] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
              Take A Look At{" "}
              <span className="relative inline-block">
                Our Work.
                <AnimatedUnderline />
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120} className="max-w-[400px]">
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Real production websites, client portals, and storefronts shipped
              by {SITE.founder}. Every build is engineered for under-1.5s mobile
              load speeds and effortless lead capture.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <TrackedLink
                href="/contact"
                intentAction="cta_request_quote"
                intentMeta={{ placement: "work_hero" }}
                className="om-btn-primary"
              >
                <span>Request a Quote</span>
                <CircledArrow className="h-4 w-4" />
              </TrackedLink>
              <Link href="/pricing" className="om-btn-soft">
                <span>See Pricing</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. REAL CASE STUDIES SHOWCASE */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 space-y-12 sm:px-6 lg:px-8">
          {CLIENT_PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const deepDive = CASE_STUDY_DEEP_DIVES[project.slug];

            return (
              <ScrollReveal
                key={project.slug}
                variant={isEven ? "left" : "right"}
              >
                <article
                  id={project.slug}
                  className="om-floating-card group rounded-[30px] p-6 sm:p-10"
                >
                  <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                    {/* Screenshot & Outcome Column */}
                    <div
                      className={`lg:col-span-5 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      } space-y-5`}
                    >
                      <div
                        className={`relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[var(--divider-line)] ${
                          project.screenshotFit === "contain-light"
                            ? "bg-[#f4f7fb]"
                            : "bg-[#141416]"
                        }`}
                      >
                        <img
                          src={project.screenshot}
                          alt={project.screenshotAlt}
                          width={project.screenshotWidth}
                          height={project.screenshotHeight}
                          loading={idx === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className={`om-lens-img h-full w-full ${
                            project.screenshotFit === "contain-light"
                              ? "object-contain p-2"
                              : "object-cover object-top"
                          }`}
                        />
                      </div>

                      {deepDive && (
                        <div className="rounded-[20px] bg-[var(--bg-peach)] p-5 border border-[var(--divider-line)]">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                            Tech Stack &amp; Architecture
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {deepDive.techStack.join(" · ")}
                          </p>
                        </div>
                      )}

                      {deepDive && (
                        <div className="rounded-[20px] bg-[#121214] p-5 text-white">
                          <p className="text-xs font-semibold text-[#00B64F]">
                            Project Outcome
                          </p>
                          <p className="mt-1.5 text-[12.5px] leading-[1.6] text-zinc-300">
                            {deepDive.outcomeNarrative}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Problem, Solution & Deliverables Column */}
                    <div
                      className={`lg:col-span-7 space-y-5 ${
                        isEven ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                      }`}
                    >
                      <p className="text-xs font-medium text-[#00B64F]">
                        {project.resultMetric} ·{" "}
                        <span className="text-[var(--text-muted)]">
                          {project.businessType} ({project.domain})
                        </span>
                      </p>

                      <h2 className="om-h2 text-2xl text-[var(--text-primary)] sm:text-3xl">
                        {project.name}
                      </h2>

                      <div className="space-y-3.5 text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                        <p>
                          <strong className="font-medium text-[var(--text-primary)]">
                            The problem:{" "}
                          </strong>
                          {deepDive
                            ? deepDive.problemNarrative
                            : project.problem}
                        </p>
                        {deepDive && (
                          <p>
                            <strong className="font-medium text-[var(--text-primary)]">
                              Our solution:{" "}
                            </strong>
                            {deepDive.solutionNarrative}
                          </p>
                        )}
                      </div>

                      <div className="border-t border-[var(--divider-line)] pt-4">
                        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                          Key Deliverables Executed
                        </p>
                        <ul className="space-y-2">
                          {project.whatWeDid.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)]"
                            >
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF6B00]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link href="/contact" className="om-btn-primary">
                          <span>Request a similar build</span>
                          <CircledArrow className="h-4 w-4" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="om-btn-soft"
                          >
                            <span>Visit live site</span>
                            <CircledArrow className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}

          {/* Live Interactive Roofing Demo Link */}
          <ScrollReveal variant="zoom">
            <div className="rounded-[28px] bg-[#121214] p-7 text-white sm:p-9 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                  Interactive Contractor Demo
                </p>
                <h2 className="om-h2 mt-2 text-2xl text-white sm:text-3xl">
                  Armor All Roofing — Live Tampa Bay Quote &amp; Storm Estimate
                  Demo
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  Want to click through a live roofing site demo with
                  click-to-call emergency dispatch and an instant Florida
                  ZIP-code estimator? Open our interactive contractor preview.
                </p>
              </div>
              <TrackedLink
                href="https://preview.evamoretechnologies.com/demo/armor-all-roofing"
                target="_blank"
                rel="noopener noreferrer"
                intentAction="click_live_demo"
                intentMeta={{ project: "armor-all-roofing" }}
                className="om-btn-primary shrink-0"
              >
                <span>Open Roofing Demo</span>
                <CircledArrow className="h-4 w-4" />
              </TrackedLink>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. ENGINEERING & PERFORMANCE STANDARDS */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Engineering Standards
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
              What Every Evamore Build Shares Under The Hood.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="right" delay={120} className="lg:col-span-5">
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Whether we are building for a care portal, an advisory team, or a
              US or Canadian contractor, every project ships on the same fast
              engineering foundation.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              index: "01",
              label: "Speed & Core Web Vitals",
              title: "Next.js App Router Architecture",
              body: "Instead of heavy drag-and-drop themes loaded with plugin bloat, we compile clean React and Next.js pages that open in under 1.5 seconds on cellular connections.",
            },
            {
              index: "02",
              label: "Mobile Conversion UX",
              title: "Above-the-Fold Action Pathways",
              body: "Over 70% of local service traffic arrives on smartphones. Every build places click-to-call buttons, clear service coverage, and short quote forms right where thumbs can reach them.",
            },
            {
              index: "03",
              label: "Search & Local Visibility",
              title: "Semantic HTML & JSON-LD Schema",
              body: "We ship clean canonical URLs, dedicated service headings, and structured ProfessionalService and FAQPage data so Google indexes your services accurately.",
            },
          ].map((standard, idx) => (
            <ScrollReveal
              key={standard.title}
              variant="zoom"
              delay={idx * 110}
              className="rounded-[26px] bg-[var(--bg-peach)] p-7 space-y-3"
            >
              <p className="text-xs font-semibold text-[#00B64F]">
                {standard.index} · {standard.label}
              </p>
              <h3 className="text-xl font-medium text-[var(--text-primary)]">
                {standard.title}
              </h3>
              <p className="text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                {standard.body}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. TESTIMONIALS DARK SECTION */}
      <section className="bg-[#121214] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="zoom" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Client Feedback
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-white sm:text-[44px]">
              Real Results From Our Recent Work
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <ScrollReveal
                key={item.leader}
                variant="zoom"
                delay={idx * 110}
                className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-[#151518] p-7 transition-colors duration-200 hover:border-[#FF6B00]/50"
              >
                <div>
                  <p className="text-xs font-medium text-[#00B64F]">
                    {item.highlightMetric}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-zinc-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1B1B1F] text-xs font-semibold text-[#FFE4DE]">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-medium text-white">
                      {item.leader}
                    </p>
                    <p className="text-[11px] text-zinc-400">{item.company}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
