"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";
import { CopyableEmail } from "./CopyableEmail";
import { BUSINESS_PHONE, SITE, formatTelHref } from "@/src/config/site";
import { trackIntent } from "@/lib/trackIntent";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function CircledArrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.25" />
      <path
        d="M7.5 10h5M10.5 7.5L13 10l-2.5 2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;
      setScrollProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const phoneHref = BUSINESS_PHONE ? `tel:${formatTelHref(BUSINESS_PHONE)}` : "";

  return (
    <header className="sticky top-0 z-50 w-full ev-glass-nav border-b border-[var(--glass-border)]">
      {/* Live Scroll-Progress Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[2.5px] w-full overflow-hidden bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#FF6B00] via-[#FF8533] to-[#00B64F] transition-[width] duration-75 ease-out"
        />
      </div>

      {/* Desktop Subtle Contact Utility Strip */}
      <div className="hidden lg:block border-b border-[var(--glass-border)] bg-[var(--bg-canvas)]/70">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-4 py-1.5 text-xs text-[var(--text-secondary)] sm:px-6 lg:px-8">
          <span>
            Websites for US &amp; Canadian Contractors · {SITE.hours}
          </span>
          <div className="flex items-center gap-5">
            {BUSINESS_PHONE && (
              <a
                href={phoneHref}
                onClick={() =>
                  trackIntent("click_phone", { placement: "header_bar" })
                }
                className="font-medium text-[var(--text-primary)] hover:text-[#FF6B00] transition-colors"
              >
                {BUSINESS_PHONE}
              </a>
            )}
            <CopyableEmail compact />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
        {/* Left: Evamore Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 focus:outline-none"
          aria-label="Evamore Technologies Home"
        >
          <Logo className="h-8 w-auto sm:h-11" uid="header" />
        </Link>

        {/* Center: Clean Minimalist Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[13.5px] transition-colors ${
                  isActive
                    ? "font-semibold text-[var(--text-primary)] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#FF6B00]"
                    : "font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Compact Quote CTA + Flat-Top Hexagon Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg-soft-btn)] text-[var(--text-primary)] transition-colors hover:bg-[#FF6B00]/20 sm:h-10 sm:w-10 cursor-pointer"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg
                className="h-4 w-4 text-[#FF6B00]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4 text-[#121214]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link
            href="/#quote-form"
            onClick={() =>
              trackIntent("cta_request_quote", { placement: "header_desktop" })
            }
            className="om-btn-primary shrink-0 gap-1.5 px-3 py-2 text-[11.5px] sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-[13px] whitespace-nowrap"
          >
            <span className="sm:hidden">Free Quote</span>
            <span className="hidden sm:inline">Get a Free Quote</span>
            <CircledArrow className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>

          {/* Mobile Flat-Top Hexagon Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-11 shrink-0 items-center justify-center text-[var(--text-primary)] transition-transform duration-200 active:scale-95 lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            <svg
              className="h-10 w-11"
              viewBox="0 0 44 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14.5 2.5 H29.5 C31.3 2.5 32.9 3.5 33.8 5.0 L40.3 16.5 C41.2 18.1 41.2 21.9 40.3 23.5 L33.8 35.0 C32.9 36.5 31.3 37.5 29.5 37.5 H14.5 C12.7 37.5 11.1 36.5 10.2 35.0 L3.7 23.5 C2.8 21.9 2.8 18.1 3.7 16.5 L10.2 5.0 C11.1 3.5 12.7 2.5 14.5 2.5 Z"
                fill="var(--bg-soft-btn)"
                stroke={mobileOpen ? "#FF6B00" : "rgba(255, 107, 0, 0.38)"}
                strokeWidth="1.5"
              />
              {mobileOpen ? (
                <path
                  d="M17 15l10 10M27 15L17 25"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M15 15h14M15 20h10M15 25h14"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--glass-border)] bg-[var(--bg-canvas)] px-5 py-5 ev-fade">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--bg-soft-btn)] text-[#FF6B00]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-3 space-y-2.5 border-t border-[var(--glass-border)] pt-3 px-2">
              {BUSINESS_PHONE && (
                <p className="text-xs">
                  <a
                    href={phoneHref}
                    onClick={() =>
                      trackIntent("click_phone", { placement: "mobile_drawer" })
                    }
                    className="font-medium text-[var(--text-primary)] hover:text-[#FF6B00]"
                  >
                    {BUSINESS_PHONE}
                  </a>
                </p>
              )}
              <CopyableEmail compact />
              <Link
                href="/#quote-form"
                onClick={() => {
                  trackIntent("cta_request_quote", {
                    placement: "mobile_drawer",
                  });
                  setMobileOpen(false);
                }}
                className="om-btn-primary mt-2 w-full"
              >
                <span>Request a Quote</span>
                <CircledArrow className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
