"use client";

import React from "react";
import Link from "next/link";
import { trackIntent, type IntentMeta } from "@/lib/trackIntent";

interface TrackedLinkProps {
  href: string;
  intentAction: string;
  intentMeta?: IntentMeta;
  external?: boolean;
  className?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: React.ReactNode;
}

export function TrackedLink({
  href,
  intentAction,
  intentMeta,
  external,
  className,
  target,
  rel,
  "aria-label": ariaLabel,
  onClick,
  children,
}: TrackedLinkProps) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    trackIntent(intentAction, intentMeta);
    onClick?.(e);
  };

  const isPlainAnchor =
    external ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://");

  if (isPlainAnchor) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
