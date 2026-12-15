import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE_CONFIG,
  CLIENT_PROJECTS,
  TESTIMONIALS,
  ARTICLES,
  FAQ_ITEMS,
} from "@/lib/site-data";
import {
  BUSINESS_PHONE,
  PRICING,
  SITE,
  formatTelHref,
} from "@/src/config/site";
import {
  HeroWalkthroughTrigger,
  ServicesAccordionSection,
  ProcessShowcaseSection,
  ClientQuestionsAndFaqSection,
  InvertedFillet,
  AnimatedUnderline,
} from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CopyableEmail } from "@/components/CopyableEmail";
import { PricingSection } from "@/components/PricingSection";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: {
    absolute:
      "Web Design for Contractors & Home Services | Evamore Technologies",
  },
  description:
    "Fast, mobile-first contractor websites with transparent pricing ($0 down + $175/month or from $950 one-time), click-to-call dispatch, and instant quote capture for US & Canadian trades.",
  alternates: {
    canonical: SITE.url,
  },
};

function IndustryLogoMark({ index }: { index: number }) {
  const icons = [
    <svg
      key="0"
      className="h-5 w-5 text-[#FF6B00]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M3 14c2.5-4 5.5-4 8 0s5.5 4 8 0" strokeLinecap="round" />
    </svg>,
    <svg
      key="1"
      className="h-5 w-5 text-[#00B64F]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 1 0 7.07 17.07l-2.83-2.83A6 6 0 1 1 18 12h4A10 10 0 0 0 12 2z" />
    </svg>,
    <svg
      key="2"
      className="h-5 w-5 text-[#FF6B00]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 5h16l-8 11L4 5zm2 14h12v2H6v-2z" />
    </svg>,
    <svg
      key="3"
      className="h-5 w-5 text-[#00B64F]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path
        d="M4 17l6-6 4 4 6-6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>,
    <svg
      key="4"
      className="h-5 w-5 text-[#FF6B00]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
    </svg>,
    <svg
      key="5"
      className="h-5 w-5 text-[#00B64F]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path
        d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
        strokeLinejoin="round"
      />
    </svg>,
  ];
  return icons[index % icons.length];
}

export default function HomePage() {
  const carouselCategories = [
    ...SITE_CONFIG.industries,
    ...SITE_CONFIG.industries,
  ];
  const phoneHref = BUSINESS_PHONE ? `tel:${formatTelHref(BUSINESS_PHONE)}` : "";

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* =====================================================================
          1. HERO SECTION (Above-the-Fold Value, Transparent Price Anchor, Direct Quote CTA & Real Client Showcase)
         ===================================================================== */}
      <section className="relative mx-auto max-w-[1180px] px-5 pb-20 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <ScrollReveal variant="left" className="lg:col-span-6">
            <h1 className="om-h1 text-[48px] leading-[1.05] text-[var(--text-primary)] sm:text-[62px] lg:text-[72px]">
              Websites That Win{" "}
              <span className="relative inline-block">
                More Jobs.
                <AnimatedUnderline className="-bottom-2 left-1 w-[92%]" />
              </span>
            </h1>

            <p className="mt-6 max-w-[490px] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              Fast, mobile-first websites and instant quote capture for roofers
              and local service contractors across the US &amp; Canada.{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                {PRICING.monthlyPlan.upfrontDisplay} +{" "}
                {PRICING.monthlyPlan.monthlyDisplay}
              </strong>{" "}
              or{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                {PRICING.oneTimeBuild.startingDisplay}
              </strong>{" "}
              one-time — with a live working preview before you pay a dime.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-3.5">
              <TrackedLink
                href="#quote-form"
                intentAction="cta_request_quote"
                intentMeta={{ placement: "hero" }}
                className="om-btn-primary"
              >
                <span>Request a Quote</span>
                <CircledArrow className="h-4 w-4" />
              </TrackedLink>

              <TrackedLink
                href="#pricing"
                intentAction="cta_see_pricing"
                intentMeta={{ placement: "hero" }}
                className="om-btn-soft"
              >
                <span>See Pricing</span>
                <CircledArrow className="h-4 w-4" />
              </TrackedLink>
            </div>
          </ScrollReveal>

          {/* Right Column: Clean Warm Editorial Collage + Floating Speed & Mobile Cards */}
          <ScrollReveal variant="right" delay={120} className="lg:col-span-6">
            <div className="relative mx-auto h-[400px] w-full max-w-[485px] sm:h-[430px]">
              {/* PIECE 1: Top-Left Matte Black Speed Card (Clean, No Avatar) */}
              <div className="group absolute left-0 top-4 z-20 w-[160px] rounded-[24px] bg-[#141416] p-4 text-white shadow-xl transition-transform duration-300 hover:scale-[1.02] sm:top-6 sm:w-[176px] sm:rounded-[26px] sm:p-5">
                <p className="text-[28px] font-normal leading-none tracking-tight text-white sm:text-[34px]">
                  <span className="text-base sm:text-lg">&lt;1.5s</span>
                </p>
                <p className="mt-1.5 max-w-[130px] text-[10.5px] leading-[1.35] text-zinc-400">
                  Mobile load speed &amp; instant quote capture.
                </p>

                <div className="mt-3.5 flex h-12 items-end justify-between gap-1.5 sm:mt-4 sm:h-14 sm:gap-2">
                  <div className="relative h-full w-3 rounded-full bg-[#242429] sm:w-3.5">
                    <div className="om-bar-1 absolute bottom-0 h-7 w-full rounded-full bg-gradient-to-t from-[#FF5500] to-[#FF944D] sm:h-8" />
                  </div>
                  <div className="relative h-full w-3 rounded-full bg-[#242429] sm:w-3.5">
                    <div className="om-bar-2 absolute bottom-0 h-5 w-full rounded-full bg-gradient-to-t from-[#FF5500] to-[#FF944D] sm:h-6" />
                  </div>
                  <div className="relative h-full w-3 rounded-full bg-[#242429] sm:w-3.5">
                    <div className="om-bar-3 absolute bottom-0 h-9 w-full rounded-full bg-gradient-to-t from-[#FF5500] to-[#FF944D] sm:h-10" />
                  </div>
                  <div className="relative h-full w-3 rounded-full bg-[#242429] sm:w-3.5">
                    <div className="om-bar-4 absolute bottom-0 h-7 w-full rounded-full bg-gradient-to-t from-[#FF5500] to-[#FF944D] sm:h-8" />
                  </div>
                  <div className="relative h-full w-3 rounded-full bg-[#242429] sm:w-3.5">
                    <div className="om-bar-5 absolute bottom-0 h-5 w-full rounded-full bg-gradient-to-t from-[#FF5500] to-[#FF944D] sm:h-6" />
                  </div>
                </div>
              </div>

              {/* PIECE 2: Warm Human Editorial Collaboration Photo with Bottom-Right Cutout */}
              <div className="group absolute right-0 top-14 z-10 h-[270px] w-[240px] sm:h-[305px] sm:w-[285px]">
                <div className="h-full w-full overflow-hidden rounded-[26px] shadow-lg sm:rounded-[28px]">
                  <img
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=760&q=80"
                    alt="Friendly team collaborating in a bright modern workspace"
                    width={285}
                    height={305}
                    fetchPriority="high"
                    decoding="async"
                    className="om-lens-img h-full w-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-[1px] -right-[1px] z-20 rounded-tl-[24px] bg-[var(--bg-canvas)] pl-3 pt-2.5 pr-1 pb-1 sm:rounded-tl-[26px] sm:pl-3.5 sm:pt-3 sm:pr-1.5">
                  <InvertedFillet
                    position="bottom-right"
                    size={20}
                    className="absolute bottom-0 -left-[19px]"
                  />
                  <InvertedFillet
                    position="bottom-right"
                    size={20}
                    className="absolute -top-[19px] right-0"
                  />
                  <HeroWalkthroughTrigger />
                </div>
              </div>

              {/* PIECE 3: Bottom-Left White Card ("01 / Built for Mobile") */}
              <div className="om-floating-card om-mobile-card group absolute bottom-3 left-3 z-30 h-[150px] w-[150px] overflow-hidden rounded-[24px] p-4 transition-transform duration-300 hover:scale-[1.03] sm:bottom-2 sm:left-[88px] sm:h-[175px] sm:w-[175px] sm:rounded-[28px] sm:p-5">
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-medium text-[var(--text-muted)]">
                      01
                    </span>
                    <div className="relative flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
                      <span
                        aria-hidden="true"
                        className="om-ripple-circle om-ripple-circle-1 h-14 w-14 sm:h-16 sm:w-16"
                      />
                      <span
                        aria-hidden="true"
                        className="om-ripple-circle om-ripple-circle-2 h-20 w-20 sm:h-24 sm:w-24"
                      />
                      <span
                        aria-hidden="true"
                        className="om-ripple-circle om-ripple-circle-3 h-28 w-28 sm:h-32 sm:w-32"
                      />
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#00B64F] text-white shadow-md shadow-[#00B64F]/30 transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
                        <svg
                          className="h-4 w-4 sm:h-5 sm:w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                          <polyline points="9 12 11 14 15 10" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <p className="text-[16px] font-medium leading-[1.18] tracking-tight text-[var(--text-primary)] sm:text-[18px]">
                    Built for <br />
                    Mobile
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Trades Carousel Strip */}
        <ScrollReveal
          variant="fade"
          delay={180}
          className="om-marquee-mask relative mt-16 w-full overflow-hidden py-4 sm:mt-14"
        >
          <div className="om-marquee-track flex flex-row flex-nowrap items-center whitespace-nowrap gap-14 pr-14 w-max">
            {carouselCategories.map((ind, idx) => (
              <div
                key={`${ind.name}-${idx}`}
                className="group inline-flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--text-primary)] opacity-80 transition-all duration-200 hover:opacity-100 hover:text-[#FF6B00] sm:text-xl cursor-default"
              >
                <span className="transition-transform duration-200 group-hover:scale-110">
                  <IndustryLogoMark index={idx} />
                </span>
                <span>{ind.name}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          2. ABOUT / TRUST SECTION (Warm Human Editorial Collage + Founder Note)
         ===================================================================== */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Warm Human Editorial Collage */}
            <ScrollReveal variant="left" className="lg:col-span-5">
              <div className="relative mx-auto h-[360px] w-full max-w-[440px] sm:h-[395px]">
                {/* Tall Left Editorial Collaboration Photo */}
                <div className="group absolute bottom-0 left-0 top-0 w-[58%] overflow-hidden rounded-[26px]">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&q=80"
                    alt="Team planning a mobile-first contractor website"
                    width={260}
                    height={395}
                    loading="lazy"
                    decoding="async"
                    className="om-lens-img h-full w-full object-cover"
                  />
                </div>

                {/* Top-Right Craftsman / Contractor Photo */}
                <div className="group absolute right-0 top-8 h-[135px] w-[142px] overflow-hidden rounded-[24px] sm:h-[145px] sm:w-[152px]">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=420&q=80"
                    alt="Local roofing and construction contractor on site"
                    width={152}
                    height={145}
                    loading="lazy"
                    decoding="async"
                    className="om-lens-img h-full w-full object-cover"
                  />
                </div>

                {/* Center Emerald Green Speed Card */}
                <div className="absolute left-[34%] top-12 z-20 rounded-[26px] bg-[var(--bg-peach)] p-2">
                  <div className="flex h-[125px] w-[132px] flex-col justify-center rounded-[20px] bg-[#00B64F] p-5 text-white shadow-lg shadow-[#00B64F]/25 transition-transform duration-300 hover:scale-105 sm:h-[135px] sm:w-[140px]">
                    <p className="text-3xl font-medium tracking-tight text-white sm:text-[34px]">
                      &lt;1.5s
                    </p>
                    <p className="mt-1 text-xs font-normal text-white/90">
                      Mobile Speed
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Direct Execution Card */}
                <div className="absolute bottom-5 right-2 z-20 rounded-[26px] bg-[var(--bg-peach)] p-2 sm:right-4">
                  <div className="om-floating-card rounded-[20px] px-5 py-4 transition-transform duration-300 hover:scale-[1.03]">
                    <p className="text-[14px] font-medium leading-tight text-[var(--text-primary)]">
                      Direct Execution <br />
                      US &amp; Canada
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Direct Note from Kenny */}
            <ScrollReveal
              variant="right"
              delay={120}
              className="lg:col-span-7 space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Direct Founder Access · Zero Middlemen
              </p>

              <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
                Built Personally By {SITE.founder}, Not Handed Off To Juniors.
              </h2>

              <blockquote className="border-l-2 border-[#FF6B00] pl-5 text-[15px] leading-[1.7] text-[var(--text-primary)]">
                &ldquo;Most contractors get burned by slow template agencies that
                charge big deposits, hide behind account managers, and take
                weeks to fix a phone number. When you work with Evamore, you
                talk directly to me. I build your working preview first so you
                can test it on your own phone before paying a dime.&rdquo;
              </blockquote>

              <p className="text-sm font-medium text-[var(--text-secondary)]">
                — Kenny, Founder of {SITE.name} ({SITE.hours})
              </p>

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--divider-line)] pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xl font-medium text-[var(--text-primary)]">
                    &lt;1.5s
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Cellular mobile load speed
                  </p>
                </div>
                <div>
                  <p className="text-xl font-medium text-[var(--text-primary)]">
                    5-10 Days
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Typical launch window
                  </p>
                </div>
                <div>
                  <p className="text-xl font-medium text-[var(--text-primary)]">
                    Preview First
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    See your site before paying
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <TrackedLink
                  href="#quote-form"
                  intentAction="cta_request_quote"
                  intentMeta={{ placement: "home_about" }}
                  className="om-btn-primary"
                >
                  <span>Request a Quote</span>
                  <CircledArrow className="h-4 w-4" />
                </TrackedLink>
                <Link href="/about" className="om-btn-soft">
                  <span>More About Kenny</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. REAL CLIENT WORK SECTION (5 Real Screenshots from public/)
         ===================================================================== */}
      <section className="bg-[#121214] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <ScrollReveal variant="left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Real Shipped Work
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-white sm:text-[44px]">
                Real Client Builds &amp; Portals
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={120}>
              <Link href="/work" className="om-btn-soft">
                <span>View Full Case Studies</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_PROJECTS.map((project, idx) => (
              <ScrollReveal
                key={project.slug}
                variant="zoom"
                delay={idx * 90}
                className={`group flex flex-col justify-between rounded-[26px] border border-white/10 bg-[#1B1B1F] p-5 transition-colors duration-300 hover:border-[#FF6B00]/50 ${
                  idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-white/10 ${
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
                      loading="lazy"
                      decoding="async"
                      className={`om-lens-img h-full w-full ${
                        project.screenshotFit === "contain-light"
                          ? "object-contain p-2"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>

                  <div className="mt-5">
                    <p className="text-xs text-[#00B64F]">
                      {project.domain} · {project.resultMetric}
                    </p>
                    <h3 className="mt-1.5 text-xl font-medium text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-zinc-300">
                      {project.oneLineResult}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-zinc-400">
                    {project.businessType}
                  </span>
                  <Link
                    href={`/work#${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF6B00] hover:underline shrink-0"
                  >
                    <span>Case study</span>
                    <CircledArrow className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. TRANSPARENT PRICING SECTION (Option A & Option B Side-by-Side)
         ===================================================================== */}
      <section
        id="pricing"
        className="mx-auto max-w-[1180px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <PricingSection mode="home" />
      </section>

      {/* =====================================================================
          5. SERVICES ACCORDION
         ===================================================================== */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                What We Build
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
                Built For Contractors That Win Calls From Google.
              </h2>

              <p className="mt-5 max-w-[360px] text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                Four focused deliverables built for roofers and local service
                contractors across the US &amp; Canada, with zero agency fluff.
              </p>

              <div className="mt-8">
                <Link href="/services" className="om-btn-primary">
                  <span>View All Services</span>
                  <CircledArrow className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="right"
              delay={140}
              className="lg:col-span-7 lg:pl-4"
            >
              <ServicesAccordionSection />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. PROCESS SHOWCASE
         ===================================================================== */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Simple Process
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
                From Audit To Launch In Days.
              </h2>
            </ScrollReveal>

            <ScrollReveal
              variant="right"
              delay={120}
              className="lg:col-span-5 lg:pl-8"
            >
              <p className="max-w-[360px] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                We pinpoint what&apos;s costing you calls, build a live working
                preview before you pay a dime, and launch your quote engine in
                5-10 business days.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="px-5 sm:px-6">
          <ProcessShowcaseSection />
        </div>
      </section>

      {/* =====================================================================
          7. FAST 4-FIELD QUOTE FORM SECTION
         ===================================================================== */}
      <section id="quote-form" className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Fast Quote Request
              </p>
              <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
                Get a Free Quote &amp; Preview Plan.
              </h2>
              <p className="text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                Tell {SITE.founder} what trade you&apos;re in and what city you
                serve. You&apos;ll get a straight answer and a live working
                preview plan within one business day.
              </p>

              <div className="rounded-[22px] bg-[#121214] p-6 text-white space-y-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Direct Email
                  </p>
                  <div className="mt-1">
                    <CopyableEmail tone="dark" />
                  </div>
                </div>
                {BUSINESS_PHONE && (
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Phone
                    </p>
                    <TrackedLink
                      href={phoneHref}
                      intentAction="click_phone"
                      intentMeta={{ placement: "home_quote_section" }}
                      className="mt-1 inline-block text-sm font-medium text-white hover:text-[#FF6B00]"
                    >
                      {BUSINESS_PHONE}
                    </TrackedLink>
                  </div>
                )}
                <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>{SITE.hours}</span>
                  <span>{SITE.serviceArea}</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={120} className="lg:col-span-7">
              <QuickQuoteForm idPrefix="home-quote" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. TESTIMONIALS (Clean Typographic Monograms, Zero Stock URLs)
         ===================================================================== */}
      <section className="bg-[#121214] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
          <ScrollReveal variant="zoom" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Client Feedback
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-white sm:text-[44px]">
              What Clients Say After Launch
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

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1B1B1F] text-xs font-semibold text-[#FFE4DE]">
                      {item.initials}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-medium text-white">
                        {item.leader}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. ARTICLES & FAQ SECTION
         ===================================================================== */}
      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <ScrollReveal variant="left">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Practical Local Guides
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
              Contractor Web &amp; SEO Guides
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120}>
            <Link href="/blog" className="om-btn-soft">
              <span>View All Guides</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARTICLES.map((post, idx) => (
            <ScrollReveal key={post.slug} variant="zoom" delay={idx * 100}>
              <Link
                href={`/blog#${post.slug}`}
                className="om-floating-card group flex h-full flex-col justify-between rounded-[24px] p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#FF6B00]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2.5 text-lg font-medium leading-snug text-[var(--text-primary)] group-hover:text-[#FF6B00] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--divider-line)] pt-4 text-xs text-[var(--text-secondary)]">
                  By {SITE.founder}
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="left" className="mb-8 max-w-xl">
          <h2 className="om-h2 text-[32px] text-[var(--text-primary)] sm:text-[40px]">
            Questions Business Owners Ask
          </h2>
        </ScrollReveal>

        <ClientQuestionsAndFaqSection />
      </section>
    </div>
  );
}
