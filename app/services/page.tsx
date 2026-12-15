import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/site-data";
import { PRICING, SITE } from "@/src/config/site";
import {
  ServicesAccordionSection,
  AnimatedUnderline,
} from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Contractor Website Design, Local SEO & Quote Capture",
  description: `Mobile-first contractor websites, click-to-call dispatch, Google Business Profile alignment, and fast quote capture for US & Canadian trades. ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} or ${PRICING.oneTimeBuild.startingDisplay}.`,
  alternates: {
    canonical: `${SITE.url}/services`,
  },
};

const SERVICE_SCREENSHOTS = [
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=760&q=80",
    alt: "Engineer inspecting performance on a mobile-first contractor website",
    width: 760,
    height: 428,
    fitClass: "object-cover",
  },
  {
    src: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=760&q=80",
    alt: "Local search metrics and instant quote capture workflow",
    width: 760,
    height: 428,
    fitClass: "object-cover",
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=760&q=80",
    alt: "Contractor accepting customer quote requests smoothly on mobile",
    width: 760,
    height: 428,
    fitClass: "object-cover",
  },
  {
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=760&q=80",
    alt: "Ongoing website hosting, security, and direct founder support",
    width: 760,
    height: 428,
    fitClass: "object-cover",
  },
];

const SERVICE_LONG_PROSE: Record<
  string,
  {
    problemSolved: string;
    howWeBuildIt: string;
    businessOutcome: string;
  }
> = {
  websites: {
    problemSolved:
      "Most contractor websites across the US and Canada are built on slow page-builder templates that take 4 to 7 seconds to load on cellular data. When a homeowner has an urgent roof leak or broken AC, they hit Back and call the next contractor on Google.",
    howWeBuildIt:
      "We engineer mobile-first contractor websites on React and Next.js so pages open in under 1.5 seconds on mobile networks. Every core service gets its own clear, plain-language page with click-to-call dispatch and an above-the-fold estimate form.",
    businessOutcome:
      "Homeowners with urgent repairs stay on your site, immediately see that you cover their area, and tap to call or request a quote instead of bouncing.",
  },
  "local-seo": {
    problemSolved:
      "Winning the click doesn't pay your crew if estimates stall in a neglected inbox or homeowners don't know whether you service their ZIP code.",
    howWeBuildIt:
      "We build instant quote estimators and local service pages aligned directly with your Google Business Profile. Every submission captures job type, address/ZIP code, and contact details 24/7, with optional Day 2 and Day 5 follow-ups.",
    businessOutcome:
      "You capture qualified homeowner job details around the clock, strengthen your Google Business visibility, and turn after-hours inquiries into booked estimates.",
  },
  "quote-followup": {
    problemSolved:
      "Many established roofing, plumbing, and home-service operators lose leads every day because their old website throws 'Not Secure' non-HTTPS warnings, has dead links, or breaks on smartphones.",
    howWeBuildIt:
      "We replace slow, outdated, or broken websites with a modern Next.js conversion engine, keeping your existing domain authority intact through clean 301 redirects, valid HTTPS security, and Core Web Vitals optimization.",
    businessOutcome:
      "Dead links, security warnings, and mobile layout bugs disappear overnight, turning your existing traffic and referrals into more quote requests.",
  },
  "care-plan": {
    problemSolved:
      "Growing contractors and service operators often need ongoing hosting, quick seasonal updates, or custom client portals without getting locked into overpriced agency retainers.",
    howWeBuildIt: `Backed by real production builds like Glamour Homecare Portal, The Wealth Code Collective, and NeuroSense Africa, we offer all-inclusive ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} monthly plans or ${PRICING.oneTimeBuild.startingDisplay} one-time builds with an optional ${PRICING.carePlan.display} Care Plan.`,
    businessOutcome: `You get direct engineering support from founder ${SITE.founder} with transparent pricing and zero bloated agency overhead.`,
  },
};

const SERVICES_FAQ_ITEMS = [
  {
    question: "What is included in a Mobile-First Contractor Website build?",
    answer:
      "Every build includes conversion-engineered pages (Home, Services, About, Contact, and Service-Area coverage), done-for-you plain-language copywriting, under-1.5s mobile speed, click-to-call dispatch, fast quote capture, Google Business alignment, and a live working preview before you pay a dime.",
  },
  {
    question: "How much does a website cost?",
    answer: `Pick Option A — Zero-Down Monthly Plan (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay}, ${PRICING.monthlyPlan.minimumTerm}, includes design, build, hosting, unlimited edits, and support), or Option B — One-Time Build (${PRICING.oneTimeBuild.startingDisplay} with an optional ${PRICING.carePlan.display} care & hosting plan).`,
  },
  {
    question:
      "Can you overhaul our slow, non-HTTPS, or broken site on our existing domain?",
    answer:
      "Yes. If you already own a domain name, we keep your domain authority intact while replacing slow templates, dead links, and non-HTTPS warnings with a fast Next.js conversion engine and clean 301 redirects.",
  },
  {
    question: "Do I have to write the service descriptions and city pages myself?",
    answer:
      "No. Share your core services and target cities/ZIP codes, and we write every service page and FAQ in clear, revenue-focused plain English.",
  },
  {
    question: "How does your Preview-First Guarantee work?",
    answer:
      "Before you pay anything, we audit your current online presence and build a live, custom working preview tailored to your business so you can test it first.",
  },
  {
    question: "Do I own 100% of the website code and domain after launch?",
    answer: `Yes on Option B (${PRICING.oneTimeBuild.startingDisplay} one-time build): upon final payment you own 100% of the code, copy, and domain with zero mandatory monthly retainers.`,
  },
];

export default function ServicesPage() {
  const servicesStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: SITE.serviceType,
      provider: {
        "@type": "ProfessionalService",
        name: SITE.name,
        url: SITE.url,
      },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Evamore Technologies Web & Conversion Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.shortTitle,
            description: `${service.summary} ${SERVICE_LONG_PROSE[service.id]?.howWeBuildIt ?? ""}`,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SERVICES_FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. SERVICES HERO */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/60 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Contractor Web Systems
            </p>
            <h1 className="om-h1 mt-3 text-[40px] text-[var(--text-primary)] sm:text-[52px] lg:text-[58px]">
              Websites That Get{" "}
              <span className="relative inline-block">
                Quote Requests,
                <AnimatedUnderline />
              </span>{" "}
              <br />
              And Capture Every Job.
            </h1>
          </ScrollReveal>

          <ScrollReveal
            variant="right"
            delay={120}
            className="lg:col-span-5 lg:pl-6"
          >
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Contractors don&apos;t need a bloated agency site. You need a fast
              mobile website that makes urgent homeowners call immediately and
              captures qualified estimate details 24/7.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <TrackedLink
                href="/contact"
                intentAction="cta_request_quote"
                intentMeta={{ placement: "services_hero" }}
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

        {/* 4 Clean Pillar Jump Cards with Editorial Visuals */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const heroPhoto = SERVICE_SCREENSHOTS[idx % SERVICE_SCREENSHOTS.length];
            return (
              <ScrollReveal key={service.id} variant="zoom" delay={idx * 90}>
                <a
                  href={`#${service.id}`}
                  className="group flex h-full flex-col justify-between rounded-[24px] bg-[var(--bg-peach)] p-4 transition-transform duration-300 hover:scale-[1.02]"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                      <img
                        src={heroPhoto.src}
                        alt={heroPhoto.alt}
                        width={heroPhoto.width}
                        height={heroPhoto.height}
                        fetchPriority={idx < 2 ? "high" : undefined}
                        decoding="async"
                        className="om-lens-img h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between border-b border-[var(--divider-line)] pb-2.5">
                      <span className="text-base font-medium text-[#FF6B00]">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-medium text-[#00B64F]">
                        {service.metricValue}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-medium text-[var(--text-primary)] group-hover:text-[#FF6B00] transition-colors">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[var(--text-primary)] group-hover:text-[#FF6B00]">
                    Details ↓
                  </p>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 2. INTERACTIVE SERVICES ACCORDION */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Business Approach
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
                How We Help You Win More Jobs From Google
              </h2>
              <p className="mt-4 max-w-[370px] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                Four integrated systems engineered for roofers, HVAC
                technicians, plumbers, remodelers, and local service businesses
                across the {SITE.serviceArea}.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="om-btn-primary">
                  <span>Request a Quote</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal
              variant="right"
              delay={140}
              className="lg:col-span-7 lg:pl-8"
            >
              <ServicesAccordionSection />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICE DEEP-DIVE CARDS WITH REAL SCREENSHOTS */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 space-y-12 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal variant="left" className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
            Service Specifications
          </p>
          <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
            What We Build &amp; Why It Converts.
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
            Every build covers the full homeowner journey, from the moment they
            search on Google to submitting a quote request on mobile.
          </p>
        </ScrollReveal>

        {SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const prose = SERVICE_LONG_PROSE[service.id];
          const shot = SERVICE_SCREENSHOTS[idx % SERVICE_SCREENSHOTS.length];
          return (
            <ScrollReveal
              key={service.id}
              variant={isEven ? "left" : "right"}
              className={`group rounded-[30px] p-6 sm:p-10 ${
                isEven ? "om-floating-card" : "bg-[var(--bg-peach)]"
              }`}
            >
              <div
                id={service.id}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  } space-y-5`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[var(--divider-line)] bg-[#141416]">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className={`om-lens-img h-full w-full ${shot.fitClass}`}
                    />
                  </div>

                  {prose && (
                    <div
                      className={`rounded-[22px] p-5 border border-[var(--divider-line)] ${
                        isEven
                          ? "bg-[var(--bg-peach)]"
                          : "bg-[var(--bg-canvas)]"
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#00B64F]">
                        Measurable Business Outcome
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                        {prose.businessOutcome}
                      </p>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    isEven ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                  }`}
                >
                  <p className="text-xs font-medium text-[#00B64F]">
                    0{idx + 1} · {service.metricLabel}: {service.metricValue}
                  </p>

                  <h3 className="om-h2 text-2xl text-[var(--text-primary)] sm:text-3xl">
                    {service.shortTitle}
                  </h3>

                  {prose ? (
                    <div className="space-y-3.5 text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                      <p>
                        <strong className="font-medium text-[var(--text-primary)]">
                          The challenge:{" "}
                        </strong>
                        {prose.problemSolved}
                      </p>
                      <p>
                        <strong className="font-medium text-[var(--text-primary)]">
                          How we engineer it:{" "}
                        </strong>
                        {prose.howWeBuildIt}
                      </p>
                    </div>
                  ) : (
                    <p className="text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  )}

                  <div className="border-t border-[var(--divider-line)] pt-4">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Core Deliverables Included
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)]"
                        >
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF6B00]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link href="/contact" className="om-btn-primary">
                      <span>Request a Quote</span>
                      <CircledArrow className="h-4 w-4" />
                    </Link>
                    <Link href="/work" className="om-btn-soft">
                      <span>See client builds</span>
                      <CircledArrow className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>

      {/* 4. INDUSTRIES & TRADES WE SERVE */}
      <section className="bg-[#121214] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Built For {SITE.serviceArea}
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-white sm:text-[44px]">
                Tailored For North American Trades &amp; Service Operators.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={120} className="lg:col-span-5">
              <p className="text-[13.5px] leading-[1.65] text-zinc-300">
                Whether you run a roofing crew or a multi-truck HVAC, plumbing,
                or home-service operation, our sites turn mobile searches into
                booked estimates.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Roofing & Storm Restoration",
                tag: "Shingle · Metal · Storm Damage · Emergency Leaks",
                body: "Emergency roof searches happen on smartphones. We build dedicated shingle, metal, and storm-repair pages, click-to-call dispatch buttons, and instant quote capture 24/7.",
              },
              {
                title: "HVAC, Plumbing & Home Services",
                tag: "HVAC · Plumbing · Electrical · Remodeling",
                body: "High-ticket residential repairs require instant speed and clear proof. We load pages in under 1.5 seconds on cellular networks and capture homeowner job details in 30 seconds.",
              },
              {
                title: "Local Service Operators & Clinics",
                tag: "Home Care · Health Clinics · Advisory Portals",
                body: "Families and local clients need reliable, HTTPS-secured pages with zero friction. Backed by real production portals, we build fast interfaces that book consultations.",
              },
            ].map((sector, idx) => (
              <ScrollReveal
                key={sector.title}
                variant="zoom"
                delay={idx * 120}
                className="flex flex-col justify-between rounded-[26px] border border-white/15 bg-[#1B1B1F] p-7 transition-colors hover:border-[#FF6B00]/50"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#00B64F]">
                    {sector.tag}
                  </p>
                  <h3 className="text-xl font-semibold text-[#FFE4DE]">
                    {sector.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65] text-zinc-300">
                    {sector.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEDICATED SERVICES FAQ SECTION */}
      <section
        id="faq"
        className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Service Questions
            </p>
            <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
              Common Questions About Our Services.
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Clear answers on how our website builds, Google Business alignment,
              and pricing options work.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="om-btn-primary">
                <span>Ask {SITE.founder} a question</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 space-y-4">
            {SERVICES_FAQ_ITEMS.map((faq, idx) => (
              <ScrollReveal
                key={faq.question}
                variant="right"
                delay={idx * 70}
                className="rounded-[24px] bg-[var(--bg-peach)] p-6 sm:p-7"
              >
                <h3 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                  {faq.answer}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
