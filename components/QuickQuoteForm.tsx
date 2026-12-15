"use client";

import React, { useEffect, useState } from "react";
import { SITE } from "@/src/config/site";
import { trackIntent } from "@/lib/trackIntent";
import { CircledArrow } from "./Navbar";

export function QuickQuoteForm({
  idPrefix = "quote",
}: {
  idPrefix?: string;
}) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submittedBusiness, setSubmittedBusiness] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const requestedPlan = new URLSearchParams(window.location.search).get("plan");
    if (requestedPlan) {
      const frameId = requestAnimationFrame(() => {
        setSelectedPlan(requestedPlan);
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, []);

  useEffect(() => {
    const handlePlanSelect = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === "string" && customEvent.detail) {
        setSelectedPlan(customEvent.detail);
      }
    };

    window.addEventListener("evamore:select-plan", handlePlanSelect);
    return () => {
      window.removeEventListener("evamore:select-plan", handlePlanSelect);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          business,
          contact,
          plan: selectedPlan || undefined,
          message,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Failed to send your quote request.");
      }

      trackIntent("submit_quote_form", {
        placement: idPrefix,
        plan: selectedPlan || "unspecified",
      });

      setSubmittedName(name.trim());
      setSubmittedBusiness(business.trim());
      setSubmitted(true);
      setName("");
      setBusiness("");
      setContact("");
      setMessage("");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong sending your request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-[#121214] p-8 text-white sm:p-10 ev-fade">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00B64F] text-white">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <polyline
              points="20 6 9 17 4 12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="om-h2 mt-5 text-2xl text-white sm:text-3xl">
          Thanks, {submittedName || "there"}. Your quote request is in.
        </h3>
        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
          Your request for{" "}
          <span className="font-medium text-white">
            {submittedBusiness || "your business"}
          </span>{" "}
          went straight to{" "}
          <span className="font-medium text-white">{SITE.email}</span>. Kenny
          will reply within one business day with your free preview plan. Need
          anything sooner? Email{" "}
          <a
            href={`mailto:${SITE.email}`}
            onClick={() =>
              trackIntent("click_email", { placement: "quote_confirmation" })
            }
            className="font-medium text-[#FF6B00] underline"
          >
            {SITE.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setErrorMessage(null);
          }}
          className="om-btn-primary mt-7 cursor-pointer"
        >
          <span>Send another request</span>
          <CircledArrow className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="om-floating-card rounded-[28px] p-6 sm:p-8 space-y-5"
    >
      {errorMessage && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {errorMessage}{" "}
          <a
            href={`mailto:${SITE.email}`}
            onClick={() =>
              trackIntent("click_email", { placement: "quote_error_fallback" })
            }
            className="underline font-semibold"
          >
            {SITE.email}
          </a>
        </div>
      )}

      {selectedPlan && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#FF6B00]/30 bg-[var(--bg-soft-btn)] px-4 py-2.5 text-xs">
          <span className="text-[var(--text-primary)]">
            Selected plan: <strong className="font-medium">{selectedPlan}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedPlan("")}
            className="text-[var(--text-secondary)] hover:text-[#FF6B00] cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-2xl border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF6B00] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-business`}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Business Name *
          </label>
          <input
            id={`${idPrefix}-business`}
            type="text"
            required
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g. Summit Roofing or Valley HVAC"
            className="mt-2 w-full rounded-2xl border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF6B00] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-contact`}
          className="block text-xs font-medium text-[var(--text-secondary)]"
        >
          Email or Phone *
        </label>
        <input
          id={`${idPrefix}-contact`}
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="you@company.com or your direct phone number"
          className="mt-2 w-full rounded-2xl border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF6B00] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-needs`}
          className="block text-xs font-medium text-[var(--text-secondary)]"
        >
          What You Need *
        </label>
        <textarea
          id={`${idPrefix}-needs`}
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your trade, city, and whether you want the $0 down monthly plan or a one-time build..."
          className="mt-2 w-full rounded-2xl border border-[var(--divider-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF6B00] focus:outline-none"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
        <p className="text-xs text-[var(--text-muted)]">
          Free live preview before you pay a dime · Reply within 1 business day.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="om-btn-primary cursor-pointer disabled:opacity-60"
        >
          <span>{submitting ? "Sending..." : "Request a Quote"}</span>
          <CircledArrow className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
