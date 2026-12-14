import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/site-data";
import { SITE } from "@/src/config/site";
import { AnimatedUnderline } from "@/components/HomeInteractive";
import { CircledArrow } from "@/components/Navbar";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contractor Website & Local SEO Guides",
  description:
    "Practical guides on mobile website speed, instant quote follow-up, and Google Business alignment for roofers and local service contractors across the US & Canada.",
  alternates: {
    canonical: `${SITE.url}/blog`,
  },
};

const ARTICLE_IMAGES = [
  "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=680&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=680&q=80",
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=680&q=80",
];

export default function BlogPage() {
  const blogStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${SITE.url}/blog#blog`,
      name: `${SITE.name}: Practical Local Business & Contractor Web Guides`,
      url: `${SITE.url}/blog`,
      publisher: {
        "@type": "ProfessionalService",
        name: SITE.name,
        url: SITE.url,
      },
      blogPost: ARTICLES.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${SITE.url}/blog#${post.slug}`,
        description: post.excerpt,
        image: `${SITE.url}/evamore-logo-banner.png`,
        author: {
          "@type": "Person",
          name: SITE.founder,
          url: `${SITE.url}/about`,
        },
        publisher: {
          "@type": "ProfessionalService",
          name: SITE.name,
          url: SITE.url,
        },
        articleSection: post.category,
        articleBody: post.sections
          .map((s) => `${s.heading}: ${s.body}`)
          .join(" "),
      })),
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
          name: "Blog & Local Guides",
          item: `${SITE.url}/blog`,
        },
      ],
    },
  ];

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. HERO + 3 EDITORIAL ARTICLE SUMMARY CARDS */}
      <section className="relative mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-16 -z-10 h-96 w-96 rounded-full bg-[#FFE4DE]/55 blur-3xl dark:bg-[#FF6B00]/10"
        />

        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="left">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Practical Local Guides
            </p>
            <h1 className="om-h1 mt-3 text-[42px] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
              Contractor{" "}
              <span className="relative inline-block">
                Guides.
                <AnimatedUnderline />
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={120}>
            <p className="max-w-[360px] text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
              Short, practical breakdowns on why local websites lose calls and
              how to turn quote requests into booked jobs.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARTICLES.map((post, idx) => (
            <ScrollReveal key={post.slug} variant="zoom" delay={idx * 110}>
              <a
                href={`#${post.slug}`}
                className="om-floating-card group flex h-full flex-col justify-between rounded-[24px] p-5"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                    <img
                      src={ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length]}
                      alt={post.title}
                      width={680}
                      height={425}
                      fetchPriority={idx === 0 ? "high" : undefined}
                      decoding="async"
                      className="om-lens-img h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-b border-[var(--divider-line)] pb-2.5 text-xs">
                    <span className="font-medium text-[#FF6B00]">
                      0{idx + 1} · {post.category}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-lg font-medium leading-snug text-[var(--text-primary)] group-hover:text-[#FF6B00] transition-colors">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--divider-line)] pt-3.5 text-xs text-[var(--text-secondary)]">
                  Written by {SITE.founder}
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 2. FULL GUIDE BREAKDOWNS */}
      <section className="bg-[var(--bg-peach)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 space-y-12 sm:px-6 lg:px-8">
          {ARTICLES.map((article, idx) => (
            <ScrollReveal
              key={article.slug}
              variant={idx % 2 === 0 ? "left" : "right"}
            >
              <article
                id={article.slug}
                className="om-floating-card group rounded-[30px] p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
                  <div className="lg:col-span-4 space-y-5">
                    <div className="rounded-[22px] bg-[var(--bg-peach)] p-5 border border-[var(--divider-line)]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#00B64F]">
                        Guide 0{idx + 1} · 30-Second Takeaways
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {article.keyTakeaways.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-primary)]"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00B64F]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="px-1 text-xs text-[var(--text-secondary)]">
                      <p className="font-medium text-[var(--text-primary)]">
                        Written by {SITE.founder}
                      </p>
                      <p>{article.readTime}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                        {article.category}
                      </p>
                      <h2 className="om-h2 mt-2 text-2xl text-[var(--text-primary)] sm:text-3xl">
                        {article.title}
                      </h2>
                    </div>

                    <div className="divide-y divide-[var(--divider-line)]">
                      {article.sections.map((sec) => (
                        <div key={sec.heading} className="py-4 first:pt-0">
                          <h3 className="text-base font-medium text-[var(--text-primary)]">
                            {sec.heading}
                          </h3>
                          <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                            {sec.body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link href="/contact" className="om-btn-primary">
                        <span>Request a Quote</span>
                        <CircledArrow className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
