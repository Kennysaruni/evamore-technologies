import type { Metadata } from "next";
import Link from "next/link";
import { PRICING_TIERS, SITE_CONFIG } from "@/lib/site-data";
import {
  OmotiveEyebrow,
  InvertedFillet,
  AnimatedUnderline,
} from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contractor Website & Quote System Pricing (USD)",
  description:
    "Flat-rate USD pricing for US & Canadian service contractors: $1,500 USD Starter sites, $2,500 USD Growth systems with ZIP-code estimators, and optional $150 USD/month Care plans.",
  alternates: {
    canonical: "https://www.evamoretechnologies.com/pricing",
  },
};

const PAYMENT_STEPS = [
  {
    step: "01",
    title: "$0 Live Working Preview",
    body: "Preview-First Guarantee: see a live, custom working demo built for your business before paying anything.",
    badge: "$0 Upfront",
    photo:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=560&q=75",
  },
  {
    step: "02",
    title: "50% To Begin Build",
    body: "Once you approve your live working preview, 50% kicks off development of your full pages, local SEO, and quote flow.",
    badge: "50% Deposit",
    photo:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: "03",
    title: "50% Before Launch",
    body: "The remaining 50% is paid only when you approve the finished site. You own 100% of the code and domain with zero mandatory retainers.",
    badge: "100% Owned",
    photo:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=560&q=75",
  },
];

const PRICING_FAQ_ITEMS = [
  {
    question: "What is the difference between the $1,500 USD Starter Site and the $2,500 USD Growth System?",
    answer:
      "The $1,500 USD Starter Site gives you a fast, 5-page mobile-first Next.js website (Home, Services, About, Contact, and 1 Local Service-Area page) with done-for-you copy, tap-to-call buttons, local SEO setup, and a quote form. The $2,500 USD Growth System adds an instant ZIP-code estimator, real-time phone/email lead alerts, automated Day 2 and Day 5 estimate follow-ups, and a lead-status tracker.",
  },
  {
    question: "How does the Preview-First Guarantee work?",
    answer:
      "Before paying anything, we build a live, custom working demo tailored to your trade and service area so you can click through the mobile speed, layout, and quote flow firsthand. If you decide not to proceed, you owe $0.",
  },
  {
    question: "Are there any hidden monthly fees or mandatory agency retainers?",
    answer:
      "No. One booked roof replacement or service job pays for the entire site, and you own it 100% with zero mandatory monthly retainers. Starter ($1,500 USD) and Growth ($2,500 USD) are one-time flat-rate builds. Our $150 USD/month Care Plan is completely optional.",
  },
  {
    question: "What if my business needs more than 5 pages or covers multiple service cities?",
    answer:
      "Additional dedicated service pages or city/ZIP-code landing pages across your US or Canadian territory can be added at a clear flat USD rate quoted upfront during your preview review.",
  },
  {
    question: "What payment methods do you accept from US and Canadian businesses?",
    answer:
      "All packages are billed in USD via major credit cards, ACH / wire transfer, or standard North American business payment rails. Billing is split 50% after you approve your live preview and 50% only after approving the finished site before launch.",
  },
  {
    question: "Can I cancel the $150 USD/month Care Plan anytime?",
    answer:
      "Yes. The optional Care Plan is billed month-to-month with zero long-term contracts. You can cancel anytime with a quick email, and your website and domain always stay 100% yours.",
  },
];

export default function PricingPage() {
  const pricingStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Evamore Technologies Website & Quote Follow-Up Packages",
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: "https://www.evamoretechnologies.com",
      },
      offers: [
        {
          "@type": "Offer",
          name: "Starter Site Package",
          price: "1500",
          priceCurrency: "USD",
          description:
            "5-page mobile-ready Next.js website with Local SEO, tap-to-call, quote form, and 100% client ownership.",
        },
        {
          "@type": "Offer",
          name: "Growth System Package",
          price: "2500",
          priceCurrency: "USD",
          description:
            "Everything in Starter plus instant SMS/email lead alerts, automated Day 2 & Day 5 quote follow-up sequence, and lead status dashboard.",
        },
        {
          "@type": "Offer",
          name: "Managed Care Plan",
          price: "150",
          priceCurrency: "USD",
          description:
            "Optional monthly managed hosting, SSL, daily backups, same-week content updates, and one-line monthly ROI report.",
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
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      {/* 1. HERO + 3 OMOTIVE PRICING CARDS */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="left">
            <OmotiveEyebrow
              first="Transparent"
              second="USD Flat-Rate Pricing"
              icon="briefcase"
            />
            <h1 className="om-h1 mt-6 text-[44px] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
              Simple Pricing, <br />
              <span className="relative inline-block">
                Built for ROI.
                <AnimatedUnderline />
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120}>
            <p className="max-w-[380px] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              One booked roof replacement or service job pays for the entire
              site, and you own it 100% with zero mandatory monthly retainers.{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                Preview-First Guarantee:
              </strong>{" "}
              See a live, custom working demo for your business before paying
              anything.
            </p>
          </ScrollReveal>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const isHighlighted = tier.highlighted;
            const planOption =
              tier.name === "Starter Site"
                ? "Starter Site ($1,500 USD)"
                : tier.name === "Growth System"
                  ? "Growth System ($2,500 USD)"
                  : "Care Plan ($150 USD / mo)";
            return (
              <ScrollReveal
                key={tier.name}
                variant="zoom"
                delay={idx * 120}
                className={`group relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-transform duration-300 hover:scale-[1.015] ${isHighlighted
                    ? "bg-[#121214] text-white shadow-2xl"
                    : "om-floating-card"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-4 py-1 text-xs font-medium ${isHighlighted
                          ? "bg-[#00B64F] text-white"
                          : "bg-[var(--bg-soft-btn)] text-[#FF6B00]"
                        }`}
                    >
                      {tier.badge}
                    </span>
                    <span
                      className={`text-xs ${isHighlighted
                          ? "text-zinc-400"
                          : "text-[var(--text-muted)]"
                        }`}
                    >
                      {tier.currency}
                    </span>
                  </div>

                  <h2
                    className={`mt-6 text-2xl font-medium ${isHighlighted ? "text-white" : "text-[var(--text-primary)]"
                      }`}
                  >
                    {tier.name}
                  </h2>

                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-xs text-[#FF6B00]">from</span>
                    <span
                      className={`text-4xl font-medium tracking-tight ${isHighlighted
                          ? "text-white"
                          : "text-[var(--text-primary)]"
                        }`}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs ${isHighlighted
                          ? "text-zinc-400"
                          : "text-[var(--text-secondary)]"
                        }`}
                    >
                      {tier.currency ? `${tier.currency} ` : ""}
                      {tier.period}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-[12.5px] leading-[1.6] ${isHighlighted
                        ? "text-zinc-400"
                        : "text-[var(--text-secondary)]"
                      }`}
                  >
                    {tier.description}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${isHighlighted
                        ? "border-white/10"
                        : "border-[var(--divider-line)]"
                      }`}
                  >
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${isHighlighted
                            ? "text-zinc-200"
                            : "text-[var(--text-secondary)]"
                          }`}
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#00B64F]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/contact?plan=${encodeURIComponent(planOption)}`}
                    className={`w-full ${isHighlighted ? "om-btn-primary" : "om-btn-soft"
                      }`}
                  >
                    <span>{tier.cta}</span>
                    <CircledArrow className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 2. HOW PAYMENT WORKS */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <ScrollReveal variant="left">
              <OmotiveEyebrow
                first="50 / 50"
                second="Payment Schedule"
                icon="key"
              />
              <h2 className="om-h2 mt-5 text-[36px] text-[var(--text-primary)] sm:text-[44px]">
                How Payment Works.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={120}>
              <p className="max-w-[380px] text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                Preview-First Guarantee: See a live, custom working demo for
                your business before paying anything. Then split 50% to begin
                and 50% only before launch.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {PAYMENT_STEPS.map((item, idx) => (
              <ScrollReveal
                key={item.step}
                variant="zoom"
                delay={idx * 120}
                className="group space-y-4"
              >
                <div className="relative h-[220px] w-full">
                  <div className="h-full w-full overflow-hidden rounded-[24px]">
                    <img
                      src={item.photo}
                      alt={item.title}
                      width={370}
                      height={220}
                      loading="lazy"
                      decoding="async"
                      className="om-lens-img h-full w-full object-cover"
                    />
                  </div>

                  <div className="absolute -bottom-[1px] -right-[1px] z-10 rounded-tl-[18px] bg-[var(--bg-peach)] pl-3 pt-2 pb-0.5 pr-0.5">
                    <InvertedFillet
                      fillClass="text-[var(--bg-peach)]"
                      position="bottom-right"
                      size={16}
                      className="absolute bottom-0 -left-[15px]"
                    />
                    <InvertedFillet
                      fillClass="text-[var(--bg-peach)]"
                      position="bottom-right"
                      size={16}
                      className="absolute -top-[15px] right-0"
                    />
                    <span className="inline-block rounded-full border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-3.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                      {item.step} · {item.badge}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEDICATED PRICING FAQ SECTION */}
      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-5">
            <OmotiveEyebrow
              first="Pricing"
              second="Questions & Terms"
              icon="users"
            />
            <h2 className="om-h2 text-[34px] text-[var(--text-primary)] sm:text-[42px]">
              Questions About Cost, Ownership &amp; Billing.
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
              Straightforward answers on how our one-time packages, 50/50
              milestone schedule, and optional monthly Care Plan work.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="om-btn-primary">
                <span>Get a Free Site Preview</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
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
