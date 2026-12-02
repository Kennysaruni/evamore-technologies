import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";
import {
  OmotiveEyebrow,
  InvertedFillet,
  ServicesAccordionSection,
  AnimatedUnderline,
} from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contractor Websites, ZIP-Code Estimators & Site Overhauls",
  description:
    "Mobile-first contractor websites, instant ZIP-code quote estimators, outdated site overhauls, and full-stack custom web portals for US & Canadian roofers and local service businesses.",
  alternates: {
    canonical: "https://www.evamoretechnologies.com/services",
  },
};

const SERVICE_DEEP_DIVE_PHOTOS = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=640&q=75",
  "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=640&q=75",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=640&q=75",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=640&q=75",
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
      "Most contractor websites across the US and Canada are built on slow, bloated page-builder templates that take 4 to 7 seconds to load on cellular data. When a homeowner has an urgent roof leak, storm damage, or broken HVAC unit, they don't read long company manifestos—if your site stalls or hides your phone number, they hit Back and call the next contractor on Google.",
    howWeBuildIt:
      "We engineer mobile-first contractor websites on React and Next.js so pages open in under 1.5 seconds on mobile networks. Every core service gets its own clear, plain-language page with a sticky tap-to-call button, an above-the-fold estimate form, and real proof of your work. Under our Preview-First Guarantee, we build a live working preview for your business before you pay a dime.",
    businessOutcome:
      "Homeowners with urgent repairs stay on your site, immediately see that you cover their area, and tap to call or request an estimate instead of bouncing to a competitor.",
  },
  "local-seo": {
    problemSolved:
      "Winning the click doesn't pay your crew if estimates stall in a neglected inbox or homeowners don't know whether you service their ZIP code. In roofing and home services, 78% of homeowners book the first contractor who responds—waiting until evening or forgetting to follow up after 48 hours quietly costs you thousands in booked jobs.",
    howWeBuildIt:
      "We build instant ZIP-code quote estimators and high-intent local search pages structured around how homeowners actually search. Every estimate submission captures job type, address/ZIP code, and contact details 24/7, fires an instant alert to your phone, and triggers polite Day 2 and Day 5 follow-up messages automatically for quiet quotes.",
    businessOutcome:
      "You capture qualified homeowner job details around the clock, show up for high-intent local searches, and turn missed after-hours inquiries into booked estimate appointments.",
  },
  "quote-followup": {
    problemSolved:
      "Many established roofing, plumbing, and home-service operators lose leads every day because their old website throws 'Not Secure' non-HTTPS warnings, has dead links, breaks on smartphones, or drops contact form submissions silently.",
    howWeBuildIt:
      "We replace slow, outdated, or broken websites with a modern conversion engine—keeping your existing domain authority intact through clean 301 redirects, valid HTTPS security, canonical tags, and Core Web Vitals speed optimization so every existing Google ranking carries straight into a faster, higher-converting site.",
    businessOutcome:
      "Dead links, security warnings, and mobile layout bugs disappear overnight—turning your existing search traffic and word-of-mouth referrals into dramatically more estimate calls.",
  },
  "care-plan": {
    problemSolved:
      "Growing service operators, care providers, and advisory practices often outgrow brochure websites and need custom intake portals, automated lead funnels, or reliable long-term engineering support—without paying $15,000+ agency retainers.",
    howWeBuildIt:
      "Backed by real production builds like Glamour Home Care, The Wealth Code Collective, and NeuroSense Africa, we engineer full-stack custom web portals and conversion funnels with PostgreSQL lead storage and fast React/Next.js frontends. Upon final payment you own 100% of your site, with an optional $150 USD/month Care Plan if you want managed hosting, same-week edits, and one-line monthly ROI reporting.",
    businessOutcome:
      "You get senior full-stack execution directly from founder Kenny Latimore—zero middlemen, zero mandatory monthly lock-in, and a measurable monthly summary of leads in, quotes sent, and jobs booked.",
  },
};

const SERVICES_FAQ_ITEMS = [
  {
    question: "What is included in a Mobile-First Contractor Website build?",
    answer:
      "Every Starter ($1,500 USD) and Growth ($2,500 USD) build includes 5 conversion-engineered pages (Home, Services, About, Contact, and 1 Local Service-Area page), done-for-you plain-language copywriting, under-1.5s mobile speed, sticky tap-to-call buttons, instant quote capture, high-intent local SEO schema, and a live working preview before you pay a dime.",
  },
  {
    question: "How do the Instant Quote & ZIP-Code Estimators work?",
    answer:
      "Homeowners enter their ZIP code, service need, and contact info in under 30 seconds—24/7. The inquiry is saved in a secure database and fires an instant alert to your phone and email. If a sent estimate goes quiet, polite Day 2 and Day 5 follow-up messages go out automatically so you close more jobs.",
  },
  {
    question: "Can you overhaul our slow, non-HTTPS, or broken site on our existing domain?",
    answer:
      "Yes. If you already own a domain name, we keep your domain authority intact while replacing slow templates, dead links, and non-HTTPS security warnings with a fast Next.js conversion engine, clean 301 redirects, and proper canonical tags.",
  },
  {
    question: "Do I have to write the service descriptions and city pages myself?",
    answer:
      "No. Busy contractors and operators don't have spare evenings to write marketing copy. Share your core services and target cities/ZIP codes, and we write every service page and FAQ in clear, revenue-focused plain English.",
  },
  {
    question: "How does your Preview-First Guarantee work?",
    answer:
      "Before you pay anything, we audit your current online presence and build a live, custom working preview tailored to your business. Only after you approve the working preview do we split the flat-rate build 50% to complete and 50% before launch.",
  },
  {
    question: "Do I own 100% of the website code and domain after launch?",
    answer:
      "Yes. Upon final payment, you own 100% of the repository, custom copy, design assets, and domain configuration with zero mandatory monthly retainers. Our $150 USD/month Care Plan is completely optional and cancelable anytime.",
  },
];

export default function ServicesPage() {
  const servicesStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Web Design, Local SEO & Automated Quote Follow-Up Systems",
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: "https://www.evamoretechnologies.com",
      },
      areaServed: [
        {
          "@type": "Country",
          name: "United States",
        },
        {
          "@type": "Country",
          name: "Canada",
        },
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
          __html: JSON.stringify(servicesStructuredData),
        }}
      />

      {/* =====================================================================
          1. BRIGHT OMOTIVE SERVICES HERO (Clean Light Canvas + 4 Visual Cutout Pillar Cards)
         ===================================================================== */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/60 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <OmotiveEyebrow
              first="Four Core Systems"
              second="Fewer Lost Customers"
              icon="briefcase"
            />

            <h1 className="om-h1 mt-6 text-[40px] text-[var(--text-primary)] sm:text-[52px] lg:text-[58px]">
              Websites That Get{" "}
              <span className="relative inline-block">
                Quote Requests,
                <AnimatedUnderline />
              </span>{" "}
              <br />
              And A System That Answers.
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120} className="lg:col-span-5 lg:pl-6">
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Most contractors don&apos;t need a bloated agency site—they need a
              fast mobile website that makes urgent homeowners call immediately
              and captures qualified estimate details 24/7.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link href="/contact" className="om-btn-primary">
                <span>Get a Free Site Preview</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="om-btn-soft">
                <span>See USD Pricing</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Visual Photo-Cutout Service Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <ScrollReveal
              key={service.id}
              variant="zoom"
              delay={idx * 100}
            >
              <a
                href={`#${service.id}`}
                className="group block rounded-[26px] bg-[var(--bg-peach)] p-4 transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="relative h-[155px] w-full">
                  <div className="h-full w-full overflow-hidden rounded-[20px]">
                    <img
                      src={SERVICE_DEEP_DIVE_PHOTOS[idx]}
                      alt={service.shortTitle}
                      width={260}
                      height={155}
                      decoding="async"
                      className="om-lens-img h-full w-full object-cover"
                    />
                  </div>

                  <div className="absolute -bottom-[1px] -right-[1px] z-10 rounded-tl-[16px] bg-[var(--bg-peach)] pl-2.5 pt-2 pb-0.5 pr-0.5">
                    <InvertedFillet
                      fillClass="text-[var(--bg-peach)]"
                      position="bottom-right"
                      size={14}
                      className="absolute bottom-0 -left-[13px]"
                    />
                    <InvertedFillet
                      fillClass="text-[var(--bg-peach)]"
                      position="bottom-right"
                      size={14}
                      className="absolute -top-[13px] right-0"
                    />
                    <span className="inline-block rounded-full border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-3 py-0.5 text-[10.5px] font-medium text-[var(--text-primary)]">
                      {service.metricValue}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between px-1 pb-1">
                  <div>
                    <span className="text-[11px] font-medium text-[#00B64F]">
                      0{idx + 1} · Pillar
                    </span>
                    <h2 className="mt-0.5 text-lg font-medium text-[var(--text-primary)] group-hover:text-[#FF6B00] transition-colors">
                      {service.title}
                    </h2>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors group-hover:bg-[#FF6B00] group-hover:text-white">
                    ↓
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE SERVICES ACCORDION (Warm Peach Section)
         ===================================================================== */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5">
              <OmotiveEyebrow
                first="Business"
                second="Approach"
                icon="briefcase"
              />
              <h2 className="om-h2 mt-5 text-[36px] text-[var(--text-primary)] sm:text-[44px]">
                How We Help You <br />
                Win More Jobs <br />
                From Google
              </h2>
              <p className="mt-4 max-w-[370px] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                Four integrated systems engineered for roofers, HVAC technicians,
                plumbers, renovators, and healthcare clinics across the US and
                Canada.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="om-btn-primary">
                  <span>Get a Free Site Preview</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={140} className="lg:col-span-7 lg:pl-8">
              <ServicesAccordionSection />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. 4 ALTERNATING SERVICE DEEP-DIVE CARDS (With Detailed Multi-Paragraph Breakdown)
         ===================================================================== */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 space-y-12 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal variant="left" className="max-w-2xl">
          <OmotiveEyebrow
            first="In-Depth"
            second="Service Specifications"
            icon="monitor"
          />
          <h2 className="om-h2 mt-4 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
            What We Build &amp; Why It Converts.
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
            Every engagement addresses the full customer journey—from the moment
            a homeowner searches on Google to the automated follow-up that turns
            your estimate into a booked job.
          </p>
        </ScrollReveal>

        {SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const prose = SERVICE_LONG_PROSE[service.id];
          return (
            <ScrollReveal
              key={service.id}
              variant={isEven ? "left" : "right"}
              className={`group rounded-[30px] p-6 sm:p-10 ${
                isEven ? "om-floating-card" : "bg-[var(--bg-peach)]"
              }`}
            >
              <div id={service.id} className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  } space-y-5`}
                >
                  <div className="relative h-[260px] sm:h-[310px] w-full">
                    <div className="h-full w-full overflow-hidden rounded-[24px]">
                      <img
                        src={SERVICE_DEEP_DIVE_PHOTOS[idx]}
                        alt={service.shortTitle}
                        width={460}
                        height={310}
                        loading="lazy"
                        decoding="async"
                        className="om-lens-img h-full w-full object-cover"
                      />
                    </div>

                    <div
                      className={`absolute -bottom-[1px] -right-[1px] z-10 rounded-tl-[20px] pl-3.5 pt-2.5 pb-0.5 pr-0.5 ${
                        isEven
                          ? "bg-[var(--glass-surface)]"
                          : "bg-[var(--bg-peach)]"
                      }`}
                    >
                      <InvertedFillet
                        fillClass={
                          isEven
                            ? "text-[var(--bg-canvas)]"
                            : "text-[var(--bg-peach)]"
                        }
                        position="bottom-right"
                        size={18}
                        className="absolute bottom-0 -left-[17px]"
                      />
                      <InvertedFillet
                        fillClass={
                          isEven
                            ? "text-[var(--bg-canvas)]"
                            : "text-[var(--bg-peach)]"
                        }
                        position="bottom-right"
                        size={18}
                        className="absolute -top-[17px] right-0"
                      />
                      <span className="inline-block rounded-full border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)]">
                        {service.metricValue}
                      </span>
                    </div>
                  </div>

                  {/* Business Outcome Summary Box */}
                  {prose && (
                    <div
                      className={`rounded-[22px] p-5 border border-[var(--divider-line)] ${
                        isEven ? "bg-[var(--bg-peach)]" : "bg-[var(--bg-canvas)]"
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
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#00B64F] px-3.5 py-1 text-xs font-medium text-white">
                      0{idx + 1} · {service.title}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {service.metricLabel}: {service.metricValue}
                    </span>
                  </div>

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
                      <span>Get a Free Site Preview</span>
                      <CircledArrow className="h-4 w-4" />
                    </Link>
                    <Link href="/work" className="om-btn-soft">
                      <span>See live examples</span>
                      <CircledArrow className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>

      {/* =====================================================================
          4. INDUSTRIES & TRADES WE SERVE ACROSS NORTH AMERICA
         ===================================================================== */}
      <section className="bg-[#121214] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <OmotiveEyebrow
                first="Built For"
                second="US & Canadian Businesses"
                icon="key"
                dark
              />
              <h2 className="om-h2 mt-5 text-[34px] text-white sm:text-[44px]">
                Tailored For High-Trust <br />
                North American Trades &amp; Clinics.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={120} className="lg:col-span-5">
              <p className="text-[13.5px] leading-[1.65] text-zinc-300">
                Whether you run a roofing and storm restoration crew in Florida
                or a multi-truck HVAC, plumbing, or home-service operation
                anywhere across the US &amp; Canada, our sites are built to turn
                mobile searches into booked estimates.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Roofing & Storm Restoration",
                tag: "Shingle · Metal · Storm Damage · Emergency Leaks",
                body: "Emergency roof searches happen almost entirely on mobile phones. We build dedicated shingle, metal, and storm-repair pages, sticky tap-to-call dispatch buttons, and instant ZIP-code roof estimators that capture jobs 24/7.",
              },
              {
                title: "HVAC, Plumbing & Home Services",
                tag: "HVAC · Plumbing · Electrical · Remodeling",
                body: "High-ticket residential repairs and installations require instant speed and clear proof. We load pages in under 1.5 seconds on cellular networks and capture homeowner job details, ZIP codes, and timelines in a 30-second quote flow.",
              },
              {
                title: "Local Service Operators & Clinics",
                tag: "Home Care · Health Clinics · Advisory Portals",
                body: "Families and local clients need reliable, HTTPS-secured pages with zero friction. Backed by real production portals, we build clean mobile-first interfaces that turn local searches into booked consultations.",
              },
            ].map((sector, idx) => (
              <ScrollReveal
                key={sector.title}
                variant="zoom"
                delay={idx * 120}
                className="flex flex-col justify-between rounded-[26px] border border-white/15 bg-[#1B1B1F] p-7 transition-colors hover:border-[#FF6B00]/50"
              >
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-[#121214] border border-white/15 px-3.5 py-1 text-[11px] font-medium text-[#00B64F]">
                    {sector.tag}
                  </span>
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

      {/* =====================================================================
          5. DEDICATED SERVICES FAQ SECTION
         ===================================================================== */}
      <section id="faq" className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
            <OmotiveEyebrow
              first="Service"
              second="Frequently Asked Questions"
              icon="users"
            />
            <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
              Common Questions About Our Services.
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Clear answers on how our website builds, local SEO architecture,
              automated quote follow-up, and 50/50 payment schedule work.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="om-btn-primary">
                <span>Ask Kenny Latimore a question</span>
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
