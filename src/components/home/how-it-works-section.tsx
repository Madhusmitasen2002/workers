"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bike,
  Check,
  ChefHat,
  User,
  Warehouse,
} from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

function HalftoneDots({
  cols = 6,
  rows = 3,
  dotClass = "bg-[#D99B16]/70",
  className = "",
}: {
  cols?: number;
  rows?: number;
  dotClass?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid gap-2 ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <span key={i} className={`size-1.5 rounded-full ${dotClass}`} />
      ))}
    </div>
  );
}

function AccentSparks({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={`size-8 text-primary ${className}`}
      fill="currentColor"
    >
      <path d="M7 14 L18 5 L15 12 Z" />
      <path d="M12 22 L32 16 L28 23 Z" />
      <path d="M9 29 L24 31 L20 36 Z" />
    </svg>
  );
}

function DashedConnector() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 36"
      fill="none"
      className="hidden w-20 shrink-0 text-primary/75 lg:block xl:w-28"
    >
      <path
        d="M6 25 C 34 7, 70 7, 97 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M90 12 L99 20.5 L87 24.5"
        stroke="currentColor"
        strokeWidth="2"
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
      className="relative overflow-hidden border-b border-border bg-[#FAF5EB] py-16 sm:py-24"
    >
      {/* Decorative organic curve, yellow halftone dots & happy smiling worker in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-16 hidden size-[460px] items-center justify-center rounded-full bg-[#EFE7D6]/75 lg:flex"
      >
        <Image
          src="/images/happy-worker.png"
          alt=""
          width={809}
          height={841}
          className="h-auto w-96 opacity-95 drop-shadow-sm"
        />
      </div>
      <HalftoneDots
        cols={6}
        rows={3}
        dotClass="bg-[#E5A922]/75"
        className="pointer-events-none absolute right-8 top-8 hidden sm:grid"
      />
      <HalftoneDots
        cols={5}
        rows={3}
        dotClass="bg-foreground/25"
        className="pointer-events-none absolute left-8 top-8 hidden sm:grid"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-14 max-w-xl">
          <div className="flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Simple Onboarding
            </p>
            <span className="h-px w-12 bg-primary/50" />
          </div>
          <h2 className="font-slab text-distressed mt-3 text-3xl font-black leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Start earning in three
            <br />
            quick steps
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Get started in minutes and turn your skills into income.
          </p>
        </FadeIn>

        {/* 3-Step Visual Flow */}
        <div className="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-4">
          {/* STEP 01 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-56 w-64 items-center justify-center">
              <span className="font-slab text-distressed absolute left-1 top-0 z-10 text-5xl font-black text-primary">
                01
              </span>
              {/* Golden Circle */}
              <div className="size-44 shrink-0 rounded-full bg-[#F3B736]/90" />
              {/* Left dark halftone dots */}
              <HalftoneDots
                cols={4}
                rows={4}
                dotClass="bg-foreground/75"
                className="absolute bottom-8 left-2"
              />
              {/* Top-right sparks */}
              <AccentSparks className="absolute right-2 top-5" />

              {/* Floating Smartphone Mockup */}
              <div className="absolute z-20 w-28 -rotate-6 rounded-2xl border-[3px] border-foreground bg-white p-2.5 shadow-xl">
                <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-foreground/20" />
                <div className="mx-auto flex size-9 items-center justify-center rounded-full bg-[#EFE7D6] text-foreground">
                  <User className="size-5" />
                </div>
                <div className="mt-2.5 space-y-1.5">
                  <div className="mx-auto h-1.5 w-16 rounded-full bg-foreground/15" />
                  <div className="mx-auto h-1.5 w-12 rounded-full bg-foreground/10" />
                </div>
                <div className="mt-3 rounded-md bg-primary py-1 text-[9px] font-semibold text-white">
                  Create Profile
                </div>
              </div>
            </div>

            <h3 className="font-slab mt-4 text-xl font-black text-foreground">
              Create your profile
            </h3>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Sign up in under 3 minutes with your phone number and basic
              skills—no lengthy resumes required.
            </p>
            <span className="mt-3 h-0.5 w-10 rounded-full bg-primary/70" />
          </motion.div>

          {/* Connector 1 -> 2 */}
          <div className="flex items-center justify-center pt-24">
            <DashedConnector />
          </div>

          {/* STEP 02 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-56 w-64 items-center justify-center">
              <span className="font-slab text-distressed absolute left-1 top-0 z-10 text-5xl font-black text-primary">
                02
              </span>
              {/* Golden Circle */}
              <div className="size-44 shrink-0 rounded-full bg-[#F3B736]/90" />
              {/* Top-right sparks */}
              <AccentSparks className="absolute right-2 top-5" />

              {/* Floating Job Category Cards */}
              <div className="absolute z-20 flex w-44 flex-col gap-2">
                <div className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-3 py-2 text-left shadow-md">
                  <span className="flex size-7 items-center justify-center rounded-md bg-[#FAF5EB] text-primary">
                    <ChefHat className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    Chef &amp; Kitchen
                  </span>
                </div>
                <div className="flex translate-x-2 items-center gap-2.5 rounded-lg border border-border bg-white px-3 py-2 text-left shadow-md">
                  <span className="flex size-7 items-center justify-center rounded-md bg-[#FAF5EB] text-[#B45309]">
                    <Bike className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    Delivery
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-3 py-2 text-left shadow-md">
                  <span className="flex size-7 items-center justify-center rounded-md bg-[#FAF5EB] text-[#4D7C4F]">
                    <Warehouse className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    Warehouse
                  </span>
                </div>
              </div>
            </div>

            <h3 className="font-slab mt-4 text-xl font-black text-foreground">
              Choose your shift
            </h3>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Browse verified hospitality, warehouse, and delivery tasks near
              you that fit your spare hours.
            </p>
            <span className="mt-3 h-0.5 w-10 rounded-full bg-primary/70" />
          </motion.div>

          {/* Connector 2 -> 3 */}
          <div className="flex items-center justify-center pt-24">
            <DashedConnector />
          </div>

          {/* STEP 03 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-56 w-64 items-center justify-center">
              <span className="font-slab text-distressed absolute left-1 top-0 z-10 text-5xl font-black text-primary">
                03
              </span>
              {/* Golden Circle */}
              <div className="size-44 shrink-0 rounded-full bg-[#F3B736]/90" />
              {/* Bottom-left dark halftone dots */}
              <HalftoneDots
                cols={4}
                rows={4}
                dotClass="bg-foreground/75"
                className="absolute bottom-5 left-3"
              />
              {/* Top-right sparks */}
              <AccentSparks className="absolute right-2 top-5" />

              {/* Wallet with ₹ & Payment Success Badge */}
              <div className="absolute z-20 flex items-center justify-center">
                {/* Rupee note peeking out */}
                <div className="absolute -top-6 right-3 h-12 w-16 rotate-12 rounded-md border border-foreground/30 bg-[#EFE7D6] px-2 py-1 text-right text-[10px] font-bold text-foreground/70 shadow-sm">
                  ₹500
                </div>
                {/* Wallet Body */}
                <div className="relative flex h-24 w-32 -rotate-3 items-center justify-center rounded-xl border-2 border-foreground/80 bg-[#3B332B] text-[#EFE7D6] shadow-xl">
                  <div className="pointer-events-none absolute inset-1.5 rounded-lg border border-dashed border-[#EFE7D6]/30" />
                  <span className="font-slab text-4xl font-black text-[#EFE7D6]">
                    ₹
                  </span>
                </div>
                {/* Green Checkmark Badge */}
                <span className="absolute -bottom-2 -right-3 flex size-11 items-center justify-center rounded-full border-2 border-white bg-[#4D7C4F] text-white shadow-lg">
                  <Check className="size-6 stroke-[3]" />
                </span>
              </div>
            </div>

            <h3 className="font-slab mt-4 text-xl font-black text-foreground">
              Get paid
            </h3>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              Complete your shift and receive instant payouts directly to your
              UPI or bank account.
            </p>
            <span className="mt-3 h-0.5 w-10 rounded-full bg-primary/70" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
