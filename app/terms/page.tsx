import type { Metadata } from "next";
import { PRICING, SITE } from "@/src/config/site";
import { AnimatedUnderline } from "@/components/HomeInteractive";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Payment schedule, site ownership, revisions, and project terms for Evamore Technologies.",
  alternates: {
    canonical: `${SITE.url}/terms`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
        Legal
      </p>
      <h1 className="om-h1 mt-3 text-[40px] text-[var(--text-primary)] sm:text-[50px]">
        Terms of{" "}
        <span className="relative inline-block">
          Service.
          <AnimatedUnderline />
        </span>
      </h1>

      <div className="mt-8 rounded-[28px] bg-[var(--bg-peach)] p-7 sm:p-10 space-y-6">
        <div className="space-y-2">
          <h2 className="text-lg font-medium text-[var(--text-primary)]">
            1. Plans &amp; payment schedule
          </h2>
          <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)]">
            Every project begins with a free live working preview. Clients may
            choose either Option A ({PRICING.monthlyPlan.title}:{" "}
            {PRICING.monthlyPlan.upfrontDisplay} +{" "}
            {PRICING.monthlyPlan.monthlyDisplay},{" "}
            {PRICING.monthlyPlan.minimumTerm}) or Option B (
            {PRICING.oneTimeBuild.title}: {PRICING.oneTimeBuild.startingDisplay}
            , billed 50% to begin full development and 50% upon completion prior
            to live domain launch).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-medium text-[var(--text-primary)]">
            2. Ownership of the finished site
          </h2>
          <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)]">
            On Option B ({PRICING.oneTimeBuild.title}), upon receipt of final
            payment you own 100% of the finished website code, custom written
            copy, and domain configuration with zero lock-in. On Option A (
            {PRICING.monthlyPlan.title}), design, build, hosting, unlimited
            edits, and support remain active throughout the{" "}
            {PRICING.monthlyPlan.minimumTerm} and ongoing monthly subscription.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-medium text-[var(--text-primary)]">
            3. Revisions &amp; Care Plan cancellation
          </h2>
          <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)]">
            Two full rounds of revisions are included during the preview and
            staging phases for one-time builds. Optional monthly Care Plans (
            {PRICING.carePlan.display}) are billed month-to-month and may be
            cancelled at any time by emailing{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-[#FF6B00] underline"
            >
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
