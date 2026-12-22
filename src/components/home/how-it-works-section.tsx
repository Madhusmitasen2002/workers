"use client";

import { motion } from "framer-motion";
import { Bike, Check, ChefHat, User, Warehouse } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

function StepDots({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`grid grid-cols-4 gap-1.5 ${className}`}>
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="size-1.5 rounded-full bg-foreground/75" />
      ))}
    </div>
  );
}

function CurvedDashedArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 84 28"
      className="hidden h-7 w-20 shrink-0 text-primary/70 lg:block"
      fill="none"
    >
      <path
        d="M4 20 C 28 4, 54 4, 76 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M70 12 L78 19 L68 22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-b border-border/70 bg-transparent py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-14 max-w-xl">
          <div className="flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Simple Onboarding
            </p>
            <span className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Start earning in three
            <br />
            quick steps
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Get started in minutes and turn your spare hours into reliable income.
          </p>
        </FadeIn>

        {/* Illustrated 3-Step Flow (no person on right) */}
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:items-start lg:gap-4">
          {/* STEP 01 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex max-w-xs flex-col items-center text-center"
          >
            <div className="relative flex h-48 w-56 items-center justify-center">
              <span className="absolute left-1 top-0 z-10 text-4xl font-extrabold tracking-tight text-primary">
                01
              </span>
              <div className="size-44 rounded-full bg-gradient-to-tr from-[#E100D6]/18 via-[#6D5DFC]/22 to-[#00C8FF]/28" />

              {/* Mini Profile Card */}
              <div className="absolute z-10 flex w-28 -rotate-6 flex-col items-center rounded-2xl border-2 border-foreground/85 bg-white px-3 py-3.5 shadow-md">
                <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-foreground">
                  <User className="size-4" />
                </span>
                <span className="mt-2 h-1.5 w-14 rounded-full bg-muted" />
                <span className="mt-1.5 h-1.5 w-10 rounded-full bg-muted" />
                <span className="mt-3 rounded-full bg-primary px-2.5 py-1 text-[9px] font-bold text-primary-foreground">
                  Create Profile
                </span>
              </div>

              <StepDots className="absolute bottom-2 left-2 z-10" />
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="absolute right-3 top-6 size-4 text-primary"
                fill="none"
              >
                <path
                  d="M4 12 L10 9 M7 5 L11 8 M8 17 L12 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3 className="mt-4 text-lg font-bold text-foreground">
              Create your profile
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Sign up in under 3 minutes with your phone number and basic
              skills—no lengthy resumes required.
            </p>
            <span className="mt-4 h-0.5 w-8 rounded-full bg-primary/60" />
          </motion.div>

          <div className="lg:mt-20">
            <CurvedDashedArrow />
          </div>

          {/* STEP 02 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex max-w-xs flex-col items-center text-center"
          >
            <div className="relative flex h-48 w-56 items-center justify-center">
              <span className="absolute left-1 top-0 z-10 text-4xl font-extrabold tracking-tight text-primary">
                02
              </span>
              <div className="size-44 rounded-full bg-gradient-to-tr from-[#E100D6]/18 via-[#6D5DFC]/22 to-[#00C8FF]/28" />

              {/* Stacked Shift Pills */}
              <div className="absolute z-10 flex w-40 flex-col gap-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white px-3 py-2 shadow-sm">
                  <span className="flex size-6 items-center justify-center rounded-md bg-secondary text-primary">
                    <ChefHat className="size-3.5" />
                  </span>
                  <span className="text-[11px] font-bold text-foreground">
                    Chef &amp; Kitchen
                  </span>
                </div>
                <div className="ml-2 flex items-center gap-2.5 rounded-xl border border-border bg-white px-3 py-2 shadow-sm">
                  <span className="flex size-6 items-center justify-center rounded-md bg-secondary text-[#E100D6]">
                    <Bike className="size-3.5" />
                  </span>
                  <span className="text-[11px] font-bold text-foreground">
                    Delivery
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-white px-3 py-2 shadow-sm">
                  <span className="flex size-6 items-center justify-center rounded-md bg-secondary text-[#00A8E8]">
                    <Warehouse className="size-3.5" />
                  </span>
                  <span className="text-[11px] font-bold text-foreground">
                    Warehouse
                  </span>
                </div>
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="absolute right-2 top-6 size-4 text-primary"
                fill="none"
              >
                <path
                  d="M4 12 L10 9 M7 5 L11 8 M8 17 L12 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3 className="mt-4 text-lg font-bold text-foreground">
              Choose your shift
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Browse verified hospitality, warehouse, and delivery tasks near
              you that fit your spare hours.
            </p>
            <span className="mt-4 h-0.5 w-8 rounded-full bg-primary/60" />
          </motion.div>

          <div className="lg:mt-20">
            <CurvedDashedArrow />
          </div>

          {/* STEP 03 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex max-w-xs flex-col items-center text-center"
          >
            <div className="relative flex h-48 w-56 items-center justify-center">
              <span className="absolute left-1 top-0 z-10 text-4xl font-extrabold tracking-tight text-primary">
                03
              </span>
              <div className="size-44 shrink-0 rounded-full bg-gradient-to-tr from-[#E100D6]/18 via-[#6D5DFC]/22 to-[#00C8FF]/28" />

              {/* Wallet & ₹500 Illustration */}
              <div className="absolute z-10 flex items-center justify-center">
                <div className="absolute -top-4 right-1 rotate-12 rounded-md border border-border bg-[#EEF5EB] px-2 py-1 text-[10px] font-bold text-[#2F5233] shadow-xs">
                  ₹500
                </div>
                <div className="flex h-20 w-28 items-center justify-center rounded-xl border-2 border-foreground/85 bg-[#2D2824] text-2xl font-bold text-white shadow-md">
                  ₹
                </div>
                <span className="absolute -bottom-2 -right-2 flex size-8 items-center justify-center rounded-full border-2 border-white bg-[#4D7C4F] text-white shadow-sm">
                  <Check className="size-4 stroke-[3]" />
                </span>
              </div>

              <StepDots className="absolute bottom-2 left-2 z-10" />
            </div>

            <h3 className="mt-4 text-lg font-bold text-foreground">
              Get paid
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Complete your shift and receive instant payouts directly to your
              UPI or bank account.
            </p>
            <span className="mt-4 h-0.5 w-8 rounded-full bg-primary/60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
