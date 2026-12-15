"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  CalendarCheck,
  Clock,
  IdCard,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const payoutBenefits = [
  {
    icon: Zap,
    text: "Direct UPI & IMPS bank transfers",
  },
  {
    icon: Clock,
    text: "Upfront shift pay shown before you accept",
  },
  {
    icon: ShieldCheck,
    text: "Zero hidden deductions or joining fees",
  },
];

const faqs = [
  {
    icon: Zap,
    solid: true,
    q: "How fast do I get paid on Kaam Pay Workspace?",
    a: "Earnings are settled immediately after shift sign-off and can be withdrawn anytime via UPI or bank transfer.",
  },
  {
    icon: BadgeIndianRupee,
    solid: false,
    q: "Is there any registration or platform fee?",
    a: "No. Joining Kaam Pay Workspace is completely free for workers—you keep 100% of your displayed shift pay.",
  },
  {
    icon: CalendarCheck,
    solid: false,
    q: "Can I work only on weekends or evenings?",
    a: "Yes. You choose every shift you accept, with zero minimum weekly hour commitments.",
  },
  {
    icon: IdCard,
    solid: false,
    q: "What documents do I need to start?",
    a: "Just a valid phone number, basic ID verification, and your UPI ID or bank account for instant payouts.",
  },
];

function HalftoneDots({
  cols = 5,
  rows = 6,
  dotClass = "bg-foreground/70",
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

export function PayoutsFaqSection() {
  return (
    <section
      id="payouts"
      className="relative overflow-hidden border-b border-border bg-[#FAF5EB] py-16 sm:py-20"
    >
      {/* Top-left & top-right halftone dots */}
      <HalftoneDots
        cols={5}
        rows={3}
        dotClass="bg-foreground/25"
        className="pointer-events-none absolute left-8 top-6 hidden sm:grid"
      />
      <HalftoneDots
        cols={6}
        rows={3}
        dotClass="bg-[#E5A922]/80"
        className="pointer-events-none absolute right-8 top-6 hidden sm:grid"
      />

      {/* Bottom-left decorative curve & yellow dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#EFE7D6]/85"
      />
      <HalftoneDots
        cols={5}
        rows={3}
        dotClass="bg-[#E5A922]/80"
        className="pointer-events-none absolute bottom-6 left-6 hidden sm:grid"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Instant Payouts + Worker & UPI Illustration */}
        <div className="lg:col-span-6">
          <FadeIn>
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4D7C4F]">
                Instant Payouts
              </p>
              <span className="h-px w-12 bg-[#4D7C4F]/40" />
            </div>
            <h2 className="font-slab text-distressed mt-2.5 text-3xl font-black leading-[1.08] tracking-tight text-foreground sm:text-4xl">
              Your earnings, when you need them
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              No waiting for monthly payroll cycles. Track every rupee earned in
              real time and cash out directly to UPI.
            </p>

            <ul className="mt-6 space-y-3.5">
              {payoutBenefits.map((benefit) => (
                <li
                  key={benefit.text}
                  className="flex items-center gap-3.5 text-sm font-medium text-foreground"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <benefit.icon className="size-4" />
                  </span>
                  <span>{benefit.text}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Collage Illustration: Golden Circle + Dots + Sparks + Worker & UPI */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative mt-2 flex items-end justify-center"
          >
            {/* Dark halftone dots on the left */}
            <HalftoneDots
              cols={5}
              rows={6}
              dotClass="bg-foreground/75"
              className="absolute bottom-8 left-4 hidden sm:grid"
            />
            {/* Terracotta sparks on top-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="absolute right-6 top-2 hidden size-9 text-primary sm:block"
              fill="currentColor"
            >
              <path d="M7 14 L18 5 L15 12 Z" />
              <path d="M12 22 L32 16 L28 23 Z" />
              <path d="M9 29 L24 31 L20 36 Z" />
            </svg>
            {/* Golden circle backdrop */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 size-64 rounded-full bg-[#F3B736]/90 sm:size-72"
            />
            <Image
              src="/images/payout-worker.png"
              alt="Happy worker checking instant UPI payout success"
              width={921}
              height={906}
              className="relative z-10 h-auto w-full max-w-[360px] object-contain"
            />
          </motion.div>
        </div>

        {/* Right Column: FAQ */}
        <div id="faq" className="lg:col-span-6 lg:pt-2">
          <FadeIn className="mb-6">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Common Questions
              </p>
              <span className="h-px w-12 bg-primary/40" />
            </div>
            <h3 className="font-slab text-distressed mt-2 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Frequently asked questions
            </h3>
          </FadeIn>

          <div className="space-y-4">
            {faqs.map((item, idx) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex items-start gap-4 rounded-2xl border border-border bg-[#FDFBF7] p-5 shadow-2xs transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F6CCB7] text-foreground">
                  <item.icon
                    className={`size-5 ${item.solid ? "fill-current" : ""}`}
                  />
                </span>
                <div>
                  <h4 className="text-base font-bold text-foreground">
                    {item.q}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
