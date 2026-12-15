"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  SERVICES,
  PROCESS_STEPS,
  CLIENT_QUESTIONS,
  FAQ_ITEMS,
} from "@/lib/site-data";
import { CircledArrow } from "./Navbar";
import { ScrollReveal } from "./ScrollReveal";
import { trackIntent } from "@/lib/trackIntent";

/**
 * Seamless concave SVG corner fillet for inverted border-radius cutouts.
 */
export function InvertedFillet({
  fillClass = "text-[var(--bg-canvas)]",
  position = "bottom-right",
  size = 20,
  className = "",
}: {
  fillClass?: string;
  position?: "bottom-right" | "top-left" | "top-right" | "bottom-left";
  size?: number;
  className?: string;
}) {
  let d = "M 20 0 L 21.5 0 L 21.5 21.5 L 0 21.5 L 0 20 A 20 20 0 0 0 20 0 Z";
  if (position === "top-right") {
    d = "M 0 -1.5 L 21.5 -1.5 L 21.5 20 L 20 20 A 20 20 0 0 0 0 0 Z";
  } else if (position === "bottom-left") {
    d = "M -1.5 0 L 0 0 A 20 20 0 0 1 20 20 L 20 21.5 L -1.5 21.5 Z";
  } else if (position === "top-left") {
    d = "M -1.5 -1.5 L 20 -1.5 L 20 0 A 20 20 0 0 1 0 20 L -1.5 20 Z";
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      style={{ overflow: "visible" }}
      className={`pointer-events-none select-none ${fillClass} ${className}`}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/**
 * Hand-drawn curved underline SVG that draws itself from left to right when scrolled into view.
 */
export function AnimatedUnderline({
  className = "-bottom-2 left-0 w-full",
}: {
  className?: string;
}) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      style={
        !inView
          ? { opacity: 0, transform: "scaleX(0)", transformOrigin: "left center" }
          : undefined
      }
      className={`pointer-events-none absolute text-[#FAD2C8] dark:text-[#FF6B00]/55 ${
        inView ? "om-draw-underline" : "om-underline-idle"
      } ${className}`}
      viewBox="0 0 220 12"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C58 2.5 154 2.5 217 8.5"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SERVICE_PREVIEWS: Record<
  string,
  {
    src: string;
    alt: string;
    width: number;
    height: number;
    fitClass: string;
  }
> = {
  websites: {
    src: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=640&q=80",
    alt: "Open laptop displaying a fast, mobile-first contractor website",
    width: 640,
    height: 360,
    fitClass: "object-cover",
  },
  "local-seo": {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=640&q=80",
    alt: "Laptop displaying an instant quote capture and local search workflow",
    width: 640,
    height: 360,
    fitClass: "object-cover",
  },
  "quote-followup": {
    src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=640&q=80",
    alt: "Smartphone showing a fast HTTPS contractor site overhaul",
    width: 640,
    height: 360,
    fitClass: "object-cover",
  },
  "care-plan": {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=640&q=80",
    alt: "Analytics and website performance monitoring dashboard",
    width: 640,
    height: 360,
    fitClass: "object-cover",
  },
};

const PROCESS_SCREENSHOTS = [
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=760&q=80",
    alt: "Developer auditing a local contractor website at desk",
    width: 760,
    height: 420,
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=760&q=80",
    alt: "Team reviewing a custom live website preview around a table",
    width: 760,
    height: 420,
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=760&q=80",
    alt: "Bright modern studio workspace for ongoing website support",
    width: 760,
    height: 420,
  },
];

const emptySubscribe = () => () => {};

export function HeroWalkthroughTrigger() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const modalContent = open ? (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md ev-fade"
      role="dialog"
      aria-modal="true"
      aria-label="How Evamore Works"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#141416] p-6 text-white shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-medium text-[#FF6B00]">
              3-Step System Walkthrough
            </p>
            <h3 className="om-h2 mt-1 text-xl text-white sm:text-2xl">
              How we turn local searches into booked jobs
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-full border border-white/15 bg-white/5 p-2 text-zinc-300 hover:border-[#FF6B00] hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#FF6B00]/50"
            >
              <span className="text-xs font-semibold text-[#00B64F]">
                Step {item.step}
              </span>
              <h4 className="mt-2 text-base font-medium text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <p className="text-xs text-zinc-400">
            See a live, custom working preview for your business before paying a
            dime.
          </p>
          <Link
            href="/#quote-form"
            onClick={() => {
              trackIntent("cta_request_quote", {
                placement: "walkthrough_modal",
              });
              setOpen(false);
            }}
            className="om-btn-primary"
          >
            <span>Get a Free Quote</span>
            <CircledArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] cursor-pointer"
      >
        <span className="om-play-pulse flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/35 transition-transform duration-200 group-hover:scale-110">
          <svg
            className="h-3.5 w-3.5 fill-current ml-0.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="group-hover:text-[#FF6B00] transition-colors">
          How it works
        </span>
      </button>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}

/**
 * Services Accordion with real project screenshots
 */
export function ServicesAccordionSection() {
  const orderedServices = [
    SERVICES[1],
    SERVICES[0],
    SERVICES[2],
    SERVICES[3],
  ];
  const [activeId, setActiveId] = useState<string>("websites");

  return (
    <div>
      {orderedServices.map((service) => {
        const isOpen = service.id === activeId;
        const preview =
          SERVICE_PREVIEWS[service.id] || SERVICE_PREVIEWS.websites;

        return (
          <div
            key={service.id}
            className={`border-b transition-colors duration-200 ${
              isOpen
                ? "border-[#FF6B00] py-6"
                : "border-[var(--divider-line)] py-5"
            } first:pt-0`}
          >
            {!isOpen ? (
              <button
                type="button"
                onClick={() => setActiveId(service.id)}
                className="flex w-full items-center justify-between text-left cursor-pointer group"
                aria-expanded={false}
              >
                <span className="text-xl sm:text-[24px] font-medium tracking-tight text-[var(--text-primary)] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#FF6B00]">
                  {service.title}
                </span>
                <svg
                  className="h-5 w-5 shrink-0 text-[var(--text-primary)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#FF6B00]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M9 6l6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ) : (
              <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-12 items-start ev-fade">
                <div className="sm:col-span-6">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className="text-left text-xl sm:text-[24px] font-medium tracking-tight text-[#FF6B00] cursor-pointer"
                    aria-expanded={true}
                  >
                    {service.title}
                  </button>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[var(--text-primary)]">
                    {service.metricLabel}:{" "}
                    <span className="text-[#00B64F]">
                      {service.metricValue}
                    </span>
                  </p>
                </div>

                <div className="sm:col-span-6 flex items-start justify-between gap-3">
                  <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-[var(--divider-line)] bg-[#f8fafc]">
                    <img
                      src={preview.src}
                      alt={preview.alt}
                      width={preview.width}
                      height={preview.height}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${preview.fitClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-label="Collapse service"
                    className="mt-1 shrink-0 text-[#FF6B00] cursor-pointer"
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        d="M18 15l-6-6-6 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * 3-Slot Process Showcase using real shipped project screenshots
 */
export function ProcessShowcaseSection() {
  const [centerIndex, setCenterIndex] = useState<number>(0);

  const leftIndex =
    (centerIndex + PROCESS_STEPS.length - 1) % PROCESS_STEPS.length;
  const rightIndex = (centerIndex + 1) % PROCESS_STEPS.length;

  const prevStep = () => setCenterIndex(leftIndex);
  const nextStep = () => setCenterIndex(rightIndex);

  const centerStep = PROCESS_STEPS[centerIndex];
  const mobileScreenshot = PROCESS_SCREENSHOTS[centerIndex];

  return (
    <ScrollReveal
      variant="zoom"
      duration={850}
      className="relative mx-auto max-w-[1240px]"
    >
      {/* Desktop Smooth Morphing 3-Slot Stage */}
      <div className="hidden md:block relative h-[370px] w-full">
        {PROCESS_STEPS.map((step, index) => {
          const isCenter = index === centerIndex;
          const isLeft = index === leftIndex;
          const screenshot = PROCESS_SCREENSHOTS[index];

          let posStyle: React.CSSProperties = {
            left: "81%",
            width: "19%",
            height: "285px",
            zIndex: 10,
          };

          if (isCenter) {
            posStyle = {
              left: "20%",
              width: "60%",
              height: "370px",
              zIndex: 20,
            };
          } else if (isLeft) {
            posStyle = {
              left: "0%",
              width: "19%",
              height: "285px",
              zIndex: 10,
            };
          }

          return (
            <div
              key={step.step}
              onClick={() => {
                if (isLeft) prevStep();
                else if (!isCenter) nextStep();
              }}
              style={posStyle}
              className={`group absolute bottom-0 transition-opacity duration-500 ${
                isCenter ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-black/10 dark:border-white/10">
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isCenter
                      ? "bg-gradient-to-t from-black/85 via-black/35 to-black/15"
                      : "bg-black/45 group-hover:bg-black/25"
                  }`}
                />

                <div className="absolute left-5 top-5 z-10 flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold tracking-wider uppercase ${
                      isCenter ? "text-[#FF6B00]" : "text-white/90"
                    }`}
                  >
                    Step {step.step}
                  </span>
                  {isCenter && (
                    <span className="text-xs text-zinc-300">· {step.tag}</span>
                  )}
                </div>

                <div
                  className={`absolute bottom-5 left-6 z-10 max-w-[44%] transition-opacity duration-500 ${
                    isCenter
                      ? "opacity-100 delay-150"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="text-lg sm:text-[21px] font-medium tracking-tight text-white">
                    {step.caption}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <div
          style={{ left: "50%", width: "30.2%" }}
          className="absolute -bottom-[2px] z-30 rounded-tl-[24px] bg-[var(--bg-peach)] pl-5 pt-3.5 pb-1.5 pr-3"
        >
          <InvertedFillet
            fillClass="text-[var(--bg-peach)]"
            position="bottom-right"
            size={22}
            className="absolute bottom-0 -left-[21px]"
          />
          <InvertedFillet
            fillClass="text-[var(--bg-peach)]"
            position="bottom-right"
            size={22}
            className="absolute -top-[21px] right-0"
          />
          <p
            key={centerStep.step}
            className="text-[11.5px] sm:text-[12.5px] leading-[1.48] text-[var(--text-secondary)] ev-fade"
          >
            {centerStep.title} {centerStep.description}
          </p>
        </div>

        <button
          type="button"
          onClick={prevStep}
          aria-label="Previous process step"
          style={{ left: "20%" }}
          className="absolute top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[var(--bg-peach)] p-1.5 cursor-pointer"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#121214] shadow-sm transition-transform duration-200 hover:scale-110">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M15 18l-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          aria-label="Next process step"
          style={{ left: "80%" }}
          className="absolute top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[var(--bg-peach)] p-1.5 cursor-pointer"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/40 transition-transform duration-200 hover:scale-110">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M9 18l6-6-6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* Mobile View */}
      <div className="md:hidden relative h-[320px] w-full">
        <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-black/10 dark:border-white/10">
          <img
            key={centerIndex}
            src={mobileScreenshot.src}
            alt={mobileScreenshot.alt}
            width={mobileScreenshot.width}
            height={mobileScreenshot.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top ev-fade"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
          <div className="absolute left-5 top-4 z-10 flex items-center gap-2 text-xs font-semibold">
            <span className="text-[#FF6B00] uppercase tracking-wider">
              Step {centerStep.step}
            </span>
            <span className="text-zinc-300 font-normal">· {centerStep.tag}</span>
          </div>
          <div className="absolute bottom-5 left-5 z-10 max-w-[44%]">
            <p className="text-base font-medium tracking-tight text-white">
              {centerStep.caption}
            </p>
          </div>
        </div>

        <div className="absolute -bottom-[2px] -right-[2px] z-20 w-[53%] rounded-tl-[24px] bg-[var(--bg-peach)] pl-4 pt-3 pb-1.5 pr-2">
          <InvertedFillet
            fillClass="text-[var(--bg-peach)]"
            position="bottom-right"
            size={20}
            className="absolute bottom-0 -left-[19px]"
          />
          <InvertedFillet
            fillClass="text-[var(--bg-peach)]"
            position="bottom-right"
            size={20}
            className="absolute -top-[19px] right-0"
          />
          <p className="text-[11px] leading-[1.45] text-[var(--text-secondary)]">
            {centerStep.title} {centerStep.description}
          </p>
        </div>

        <button
          type="button"
          onClick={prevStep}
          aria-label="Previous process step"
          className="absolute left-2 top-[46%] -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-peach)] p-1.5 cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#121214] shadow-sm">
            ‹
          </span>
        </button>
        <button
          type="button"
          onClick={nextStep}
          aria-label="Next process step"
          className="absolute right-2 top-[46%] -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-peach)] p-1.5 cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-md">
            ›
          </span>
        </button>
      </div>
    </ScrollReveal>
  );
}

export function ClientQuestionsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CLIENT_QUESTIONS.slice(0, 3).map((item, idx) => (
          <ScrollReveal
            key={item.question}
            variant="zoom"
            delay={idx * 110}
            className="om-floating-card flex flex-col justify-between rounded-[24px] p-6"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00B64F]">
                {item.proofTag}
              </p>
              <h3 className="mt-2.5 text-base font-medium leading-snug text-[var(--text-primary)]">
                &ldquo;{item.question}&rdquo;
              </h3>
            </div>

            <div className="mt-4 border-t border-[var(--divider-line)] pt-3.5">
              <p className="text-xs font-medium text-[#FF6B00]">
                {item.solutionTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.solutionBody}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal
        variant="zoom"
        delay={140}
        className="om-floating-card rounded-[26px] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="om-h2 text-2xl text-[var(--text-primary)]">
              Common Questions
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Plain answers on timeline, pricing, and site ownership.
            </p>
            <Link
              href="/#quote-form"
              onClick={() =>
                trackIntent("cta_request_quote", { placement: "faq" })
              }
              className="om-btn-primary mt-5"
            >
              <span>Request a Quote</span>
              <CircledArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--divider-line)]">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-medium text-[var(--text-primary)] group-hover:text-[#FF6B00] transition-colors">
                      {faq.question}
                    </span>
                    <span className="text-lg font-medium text-[#FF6B00]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] ev-fade">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
