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

      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-4 sm:px-6 lg:px-8">
        {/* Left: Evamore Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 focus:outline-none"
          aria-label="Evamore Technologies Home"
        >
          <Logo className="h-9 w-auto sm:h-11" uid="header" />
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

        {/* Right: Theme Toggle + Primary High-Contrast Quote CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-soft-btn)] text-[var(--text-primary)] transition-colors hover:bg-[#FF6B00]/20 cursor-pointer"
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
            className="hidden sm:inline-flex om-btn-primary !px-5 !py-2.5 !text-[13px] whitespace-nowrap"
          >
            <span>Get a Free Quote</span>
            <CircledArrow className="h-4 w-4" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-soft-btn)] text-[var(--text-primary)] lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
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
