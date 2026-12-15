"use client";

import React from "react";
import Link from "next/link";
import { PRICING } from "@/src/config/site";
import { trackIntent } from "@/lib/trackIntent";
import { CircledArrow } from "./Navbar";

export function PricingSection({ mode }: { mode: "home" | "pricing" }) {
  const monthly = PRICING.monthlyPlan;
  const oneTime = PRICING.oneTimeBuild;

  const handleSelectPlan = (planValue: string) => {
    trackIntent("select_pricing_plan", { plan: planValue, mode });
    if (mode === "home") {
      window.dispatchEvent(
        new CustomEvent("evamore:select-plan", { detail: planValue })
      );
    }
  };

  const getCtaHref = (planValue: string) =>
    mode === "home"
      ? "#quote-form"
      : `/contact?plan=${encodeURIComponent(planValue)}`;

  return (
    <div>
      {mode === "home" ? (
        <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
              Transparent Pricing
            </p>
            <h2 className="om-h2 mt-2 text-[34px] text-[var(--text-primary)] sm:text-[44px]">
              Clear Pricing. Zero Guesswork.
            </h2>
          </div>
          <p className="max-w-[430px] text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
            Know what a custom contractor website costs before you ever reach
            out. Pick the zero-down monthly plan or pay once and own everything
            outright.
          </p>
        </div>
      ) : (
        <h2 className="sr-only">Contractor Website Pricing Options</h2>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
        {/* Option A — Zero-Down Monthly Plan */}
        <div className="flex flex-col justify-between rounded-[28px] bg-[#121214] p-7 text-white shadow-2xl sm:p-9">
          <div>
            <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                {monthly.optionLabel}
              </span>
              <span className="text-xs text-zinc-400">
                {monthly.minimumTerm}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-medium text-white">
              {monthly.title}
            </h3>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-4xl font-medium tracking-tight text-white sm:text-[42px]">
                {monthly.upfrontDisplay}
              </span>
              <span className="text-xl font-medium text-[#FF6B00]">
                + {monthly.monthlyDisplay}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              {monthly.minimumTerm} · Includes design, build, hosting, unlimited
              edits &amp; ongoing support
            </p>

            <p className="mt-4 text-[13.5px] leading-[1.6] text-zinc-300">
              {monthly.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
              {monthly.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-zinc-200"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00B64F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href={getCtaHref(monthly.planQueryValue)}
              onClick={() => handleSelectPlan(monthly.planQueryValue)}
              className="om-btn-primary w-full"
            >
              <span>{monthly.ctaLabel}</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Option B — One-Time Build */}
        <div className="om-floating-card flex flex-col justify-between rounded-[28px] p-7 sm:p-9">
          <div>
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--divider-line)] pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#00B64F]">
                {oneTime.optionLabel}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                100% Ownership
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-medium text-[var(--text-primary)]">
              {oneTime.title}
            </h3>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-[42px]">
                {oneTime.startingDisplay}
              </span>
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                USD one-time
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-[#FF6B00]">
              + {oneTime.carePlanNote}
            </p>

            <p className="mt-4 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
              {oneTime.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[var(--divider-line)] pt-6">
              {oneTime.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00B64F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href={getCtaHref(oneTime.planQueryValue)}
              onClick={() => handleSelectPlan(oneTime.planQueryValue)}
              className="om-btn-soft w-full"
            >
              <span>{oneTime.ctaLabel}</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {mode === "home" && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <p>
            Every build starts with our Preview-First Guarantee: see your live
            working site before paying a dime.
          </p>
          <Link
            href="/pricing"
            className="font-medium text-[#FF6B00] hover:underline"
          >
            Compare full pricing &amp; FAQ →
          </Link>
        </div>
      )}
    </div>
  );
}
