import type { Metadata } from "next";
import { BUSINESS_PHONE, SITE, formatTelHref } from "@/src/config/site";
import { ContactForm } from "@/components/ContactForm";
import { AnimatedUnderline } from "@/components/HomeInteractive";
import { CopyableEmail } from "@/components/CopyableEmail";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Request a Free Contractor Website Quote",
  description: `Request a free quote and live working site preview from ${SITE.founder}. Fast 4-field quote form or direct email at ${SITE.email}.`,
  alternates: {
    canonical: `${SITE.url}/contact`,
  },
};

export default function ContactPage() {
  const phoneHref = BUSINESS_PHONE ? `tel:${formatTelHref(BUSINESS_PHONE)}` : "";

  const contactStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${SITE.url}/contact#contact`,
      name: `Contact ${SITE.name}: Request a Free Quote`,
      url: `${SITE.url}/contact`,
      description: `Request a free quote and custom working website preview directly from founder ${SITE.founder} (${SITE.hours}).`,
      mainEntity: {
        "@type": "ProfessionalService",
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales and customer support",
          email: SITE.email,
          areaServed: ["US", "CA"],
          availableLanguage: ["English"],
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: `${SITE.url}/contact`,
        },
      ],
    },
  ];

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Heading + Kenny's Portrait + Direct Email / Conditional Phone */}
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Fast Quote Request · 1-Day Reply
            </p>

            <h1 className="om-h1 text-[40px] text-[var(--text-primary)] sm:text-[52px]">
              Tell Us What&apos;s{" "}
              <span className="relative inline-block">
                Not Working.
                <AnimatedUnderline />
              </span>
            </h1>

            <p className="max-w-[400px] text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
              Fill out the 4-field quote form and {SITE.founder} will reply
              within one business day with a clear plan and a live working
              preview before you pay a dime.
            </p>

            {/* Editorial Collaboration Photo */}
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[var(--divider-line)]">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=680&q=80"
                alt="Planning a custom contractor website preview"
                width={680}
                height={382}
                loading="lazy"
                decoding="async"
                className="om-lens-img h-full w-full object-cover"
              />
            </div>

            {/* Direct Contact Details Card */}
            <div className="rounded-[24px] bg-[#121214] p-6 text-white space-y-4">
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
                    intentMeta={{ placement: "contact_page" }}
                    className="mt-1 inline-block text-sm font-medium text-white hover:text-[#FF6B00] transition-colors"
                  >
                    {BUSINESS_PHONE}
                  </TrackedLink>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                <span className="text-zinc-400">Hours</span>
                <span className="font-medium text-[#00B64F]">{SITE.hours}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Coverage</span>
                <span className="font-medium text-white">
                  {SITE.serviceArea}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Fast 4-Field Quote Form */}
          <ScrollReveal
            variant="right"
            delay={140}
            className="lg:col-span-7 rounded-[34px] bg-[var(--bg-peach)] p-4 sm:p-7"
          >
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
