"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DbcLogo } from "@/components/ui/dbc-logo";

const platformLinks = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Opportunities", href: "/#opportunities" },
  { label: "Instant Payouts", href: "/#payouts" },
  { label: "FAQ", href: "/#faq" },
];

const accountLinks = [
  { label: "Sign In", href: "/login" },
  { label: "Register", href: "/signup" },
  { label: "Worker Dashboard", href: "/dashboard" },
];

const journeySteps = [
  {
    step: "01",
    title: "Create Profile",
    subtitle: "Under 3 minutes",
  },
  {
    step: "02",
    title: "Pick Verified Shift",
    subtitle: "Near your location",
  },
  {
    step: "03",
    title: "Get Paid",
    subtitle: "Direct UPI payout",
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-white/65 backdrop-blur-xs">
      {/* Subtle DBC.AI Ambient Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -bottom-24 size-72 rounded-full bg-[#E100D6]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -top-20 size-80 rounded-full bg-[#00C8FF]/10 blur-3xl"
      />

      {/* Fine Line-Art Background Shapes (Cardboard Boxes, Helmet, Wrench, Rupee Coin, Clipboard) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full opacity-[0.22]"
        fill="none"
      >
        <defs>
          <linearGradient id="footerLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E100D6" />
            <stop offset="50%" stopColor="#6D5DFC" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
        </defs>

        {/* Connecting Dashed Curves */}
        <path
          d="M-20 260 C 180 180, 320 310, 520 220 S 860 150, 1080 250 S 1320 190, 1460 230"
          stroke="url(#footerLineGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <path
          d="M120 40 C 310 110, 480 20, 680 95 S 1060 30, 1280 110"
          stroke="#6D5DFC"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.6"
        />

        {/* Stacked Cardboard Boxes (Bottom-Left) */}
        <g transform="translate(36, 195) rotate(-8)" stroke="#6D5DFC" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="0" y="34" width="68" height="54" rx="4" />
          <path d="M0 48 H68 M26 34 V48 M42 34 V48" />
          <path d="M12 68 H28" strokeLinecap="round" />
          {/* Top smaller box */}
          <rect x="14" y="0" width="44" height="34" rx="3" />
          <path d="M14 12 H58 M31 0 V12 M41 0 V12" />
        </g>

        {/* Safety Helmet Outline (Top-Left-Center) */}
        <g transform="translate(390, 26) rotate(10)" stroke="#00A8E8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 38 C10 18, 26 8, 42 8 C58 8, 74 18, 74 38" />
          <path d="M4 38 H80 C82 38, 84 42, 80 44 H4 C0 42, 2 38, 4 38 Z" />
          <path d="M42 8 V38 M28 13 L25 38 M56 13 L59 38" opacity="0.7" />
        </g>

        {/* Clipboard / Shift Checklist (Center) */}
        <g transform="translate(650, 215) rotate(6)" stroke="#E100D6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="0" y="8" width="52" height="66" rx="6" />
          <rect x="15" y="2" width="22" height="10" rx="3" />
          <path d="M12 28 H40 M12 41 H40 M12 54 H30" />
        </g>

        {/* Wrench / Tool (Top-Center-Right) */}
        <g transform="translate(860, 30) rotate(-22)" stroke="#6D5DFC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 14 A12 12 0 1 0 32 28 L58 54 A6 6 0 0 0 66 46 L40 20 A12 12 0 0 0 18 14 Z" />
          <circle cx="24" cy="22" r="4" />
        </g>

        {/* Cardboard Parcel Box (Right) */}
        <g transform="translate(1285, 190) rotate(9)" stroke="#00A8E8" strokeWidth="1.6" strokeLinejoin="round">
          <polygon points="36,0 72,18 36,36 0,18" />
          <polygon points="0,18 36,36 36,76 0,58" />
          <polygon points="72,18 36,36 36,76 72,58" />
          <path d="M18 9 L54 27 M54 27 V42" />
        </g>

        {/* Rupee Coin + Sparkles (Top-Right) */}
        <g transform="translate(1150, 34)" stroke="#E100D6" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="24" cy="24" r="20" />
          <circle cx="24" cy="24" r="15" strokeDasharray="3 3" opacity="0.6" />
          <path d="M18 16 H30 M18 21 H30 M23 16 C27 16, 28 24, 21 25 L29 33" />
        </g>

        {/* Subtle Geometric Sparkles & Dots */}
        <circle cx="250" cy="140" r="3" fill="#00C8FF" />
        <circle cx="560" cy="160" r="2.5" fill="#E100D6" />
        <circle cx="1010" cy="195" r="3" fill="#6D5DFC" />
        <path d="M1060 72 L1064 62 L1068 72 L1078 76 L1068 80 L1064 90 L1060 80 L1050 76 Z" stroke="#00A8E8" strokeWidth="1.2" />
        <path d="M210 295 L213 288 L216 295 L223 298 L216 301 L213 308 L210 301 L203 298 Z" stroke="#6D5DFC" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <DbcLogo />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Pick up verified nearby shifts around your schedule and receive
              same-day payouts directly to your UPI account. No joining fees.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-foreground mb-3.5">
                Platform
              </h3>
              <ul className="space-y-2.5">
                {platformLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-foreground mb-3.5">
                Account
              </h3>
              <ul className="space-y-2.5">
                {accountLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Clean Editorial 3-Step Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border/80 bg-white/80 p-6 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-3 mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">
                  How It Works
                </p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Create account
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 divide-y divide-border sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                {journeySteps.map(({ step, title, subtitle }, idx) => (
                  <div
                    key={step}
                    className={idx === 0 ? "pt-0 sm:pr-4" : "pt-4 sm:pt-0 sm:pl-4"}
                  >
                    <p className="text-xs font-extrabold tracking-wider text-dbc-gradient">
                      {step}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-foreground">
                      {title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 DBC.AI. All rights reserved.</p>
          <p>Built for flexible earners across India.</p>
        </div>
      </div>
    </footer>
  );
}
