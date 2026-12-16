"use client";

import Image from "next/image";
import Link from "next/link";
import { IndianRupee } from "lucide-react";

const footerLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "Instant Payouts", href: "#payouts" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#FAF5EB]">
      {/* Top-right yellow halftone dots & terracotta sparks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-6 hidden grid-cols-5 gap-2 sm:grid"
      >
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-[#E5A922]/85" />
        ))}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="pointer-events-none absolute right-36 top-14 hidden size-8 -scale-x-100 text-primary sm:block"
        fill="currentColor"
      >
        <path d="M7 14 L18 5 L15 12 Z" />
        <path d="M12 22 L32 16 L28 23 Z" />
        <path d="M9 29 L24 31 L20 36 Z" />
      </svg>

      {/* Top-left subtle dark halftone dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-6 hidden grid-cols-5 gap-2 sm:grid"
      >
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-foreground/25" />
        ))}
      </div>

      {/* Bottom-left yellow halftone dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-8 hidden grid-cols-6 gap-2 sm:grid"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-[#E5A922]/75" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Brand & Navigation */}
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <IndianRupee className="size-4 stroke-[2.5]" />
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-slab text-distressed text-2xl font-black tracking-tight text-primary">
                  Kaam Pay
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Workspace
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Work from your space or pick up nearby shifts—complete tasks on
              camera or on-site and receive instant{" "}
              <span className="font-semibold text-foreground">₹</span> payouts
              directly to your UPI.
            </p>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: 2D Hand-Drawn Animated Journey GIF (blended seamlessly) */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[500px]">
              <Image
                src="/images/kaam-pay-journey.gif"
                alt="2D hand-drawn animated journey of a worker using Kaam Pay Workspace"
                width={800}
                height={450}
                unoptimized
                className="h-auto w-full object-cover [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_100%)]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Kaam Pay Workspace. All rights reserved.</p>
          <p>Hand-crafted for flexible earners across India.</p>
        </div>
      </div>
    </footer>
  );
}
