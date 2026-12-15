import type { Metadata } from "next";
import { PRICING, SITE } from "@/src/config/site";
import { AnimatedUnderline } from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PricingSection } from "@/components/PricingSection";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Transparent Contractor Website Pricing ($0 Down or From $950)",
  description: `Clear website pricing for US & Canadian contractors: Option A Zero-Down Monthly Plan (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay}) or Option B One-Time Build (${PRICING.oneTimeBuild.startingDisplay} + optional ${PRICING.carePlan.display} care & hosting).`,
  alternates: {
    canonical: `${SITE.url}/pricing`,
  },
};

const PAYMENT_STEPS = [
  {
    step: "01",
    title: "Live Working Preview ($0 Upfront)",
    body: "Before you pay anything, we build a custom working preview for your contracting business so you can test the speed and quote flow on your phone.",
    label: "$0 Upfront",
  },
  {
    step: "02",
    title: "Choose Monthly or One-Time",
    body: `Pick ${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} (${PRICING.monthlyPlan.minimumTerm}) for everything bundled, or ${PRICING.oneTimeBuild.startingDisplay} one-time to own your site 100% outright.`,
    label: "Clear Terms",
  },
  {
    step: "03",
    title: "Launch in Days & Capture Jobs",
    body: `One-time builds include zero mandatory retainers. Add our ${PRICING.carePlan.display} care & hosting plan only if you want hands-off hosting, updates, and monitoring.`,
    label: "Zero Lock-In",
  },
];

const PRICING_FAQ_ITEMS = [
  {
    question: `What is included in Option A (${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay})?`,
    answer: `Our Zero-Down Monthly Plan has a ${PRICING.monthlyPlan.minimumTerm} and includes custom design and build, fast mobile optimization (<1.5s), click-to-call and quote capture setup, Google Business Profile alignment, managed hosting, unlimited content edits, and ongoing support.`,
  },
  {
    question: `What is included in Option B (${PRICING.oneTimeBuild.startingDisplay} One-Time Build)?`,
    answer: `Your custom contractor website is built from ${PRICING.oneTimeBuild.startingDisplay} USD one-time depending on page count and quote estimator complexity. Upon final payment, you own 100% of the code, copy, and domain. You can manage hosting yourself or add our optional ${PRICING.carePlan.display} care & hosting plan.`,
  },
  {
    question: "How does the Preview-First Guarantee work?",
    answer:
      "Before paying anything, we build a live, custom working demo tailored to your trade and service area so you can click through the mobile speed, layout, and quote flow firsthand. If you decide not to proceed, you owe $0.",
  },
  {
    question: `Can I cancel the optional ${PRICING.carePlan.display} care & hosting plan anytime?`,
    answer: `Yes. On Option B one-time builds, the ${PRICING.carePlan.display} care & hosting plan is completely optional and billed month-to-month with zero long-term contracts. Cancel anytime with a quick email to ${SITE.email}.`,
  },
  {
    question: "How is a one-time build paid?",
    answer:
      "After you approve your free live working preview, one-time builds are split 50% to begin full development and 50% only when you approve the finished site for launch.",
  },
  {
    question: "What payment methods do you accept from US and Canadian businesses?",
    answer:
      "All plans are billed in USD via major credit cards, ACH / wire transfer, or standard North American business payment rails.",
  },
];

export default function PricingPage() {
  const pricingStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Contractor Website Design & Development Packages",
      provider: {
        "@type": "ProfessionalService",
        name: SITE.name,
        url: SITE.url,
      },
      offers: [
        {
          "@type": "Offer",
          name: PRICING.monthlyPlan.title,
          price: String(PRICING.monthlyPlan.monthlyAmount),
          priceCurrency: "USD",
          description: `${PRICING.monthlyPlan.upfrontDisplay} + ${PRICING.monthlyPlan.monthlyDisplay} (${PRICING.monthlyPlan.minimumTerm}). Includes custom design, build, hosting, unlimited edits, and ongoing support.`,
        },
        {
          "@type": "Offer",
          name: PRICING.oneTimeBuild.title,
          price: String(PRICING.oneTimeBuild.startingAmount),
          priceCurrency: "USD",
          description: `${PRICING.oneTimeBuild.startingDisplay} one-time custom contractor website build with 100% ownership.`,
        },
        {
          "@type": "Offer",
          name: "Optional Care & Hosting Plan",
          price: String(PRICING.carePlan.amount),
          priceCurrency: "USD",
          description: `Optional ${PRICING.carePlan.display} managed hosting, SSL, backups, and same-week edits for one-time builds.`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PRICING_FAQ_ITEMS.map((item) => ({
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
          __html: JSON.stringify(pricingStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. HERO + TWO TRANSPARENT PRICING OPTIONS */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="left">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Transparent USD Pricing
            </p>
            <h1 className="om-h1 mt-3 text-[42px] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
              Simple Pricing, <br />
              <span className="relative inline-block">
                Built for ROI.
                <AnimatedUnderline />
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120}>
            <p className="max-w-[400px] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              You shouldn&apos;t have to sit through a sales call just to see
              what a contractor website costs. Choose{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                {PRICING.monthlyPlan.upfrontDisplay} +{" "}
                {PRICING.monthlyPlan.monthlyDisplay}
              </strong>{" "}
              or a one-time build{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                {PRICING.oneTimeBuild.startingDisplay}
              </strong>
              .
            </p>
          </ScrollReveal>
        </div>

        <PricingSection mode="pricing" />
      </section>

      {/* 2. HOW PAYMENT & OWNERSHIP WORK */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <ScrollReveal variant="left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Preview-First Process
              </p>
              <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
                How Payment &amp; Ownership Work.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={120}>
              <p className="max-w-[380px] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                Preview-First Guarantee: test a live working demo for your
                business on your own phone before paying a dime.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PAYMENT_STEPS.map((item, idx) => (
              <ScrollReveal
                key={item.step}
                variant="zoom"
                delay={idx * 100}
                className="om-floating-card flex flex-col justify-between rounded-[26px] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-[var(--divider-line)] pb-3">
                    <span className="text-2xl font-medium text-[#FF6B00]">
                      {item.step}
                    </span>
                    <span className="text-xs font-medium text-[#00B64F]">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEDICATED PRICING FAQ SECTION */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Pricing &amp; Terms
            </p>
            <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
              Questions About Cost, Ownership &amp; Billing.
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Straightforward answers on how our Zero-Down Monthly Plan,
              One-Time Build, and optional {PRICING.carePlan.display} Care Plan
              work.
            </p>
            <div className="pt-2">
              <TrackedLink
                href="/contact"
                intentAction="cta_request_quote"
                intentMeta={{ placement: "pricing_faq" }}
                className="om-btn-primary"
              >
                <span>Request a Quote</span>
                <CircledArrow className="h-4 w-4" />
              </TrackedLink>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 space-y-4">
            {PRICING_FAQ_ITEMS.map((faq, idx) => (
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
