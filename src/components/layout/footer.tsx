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
    <footer className="relative overflow-hidden border-t border-border/70 bg-white/55 backdrop-blur-xs">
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
