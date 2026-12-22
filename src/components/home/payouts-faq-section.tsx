"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const livePayouts = [
  {
    id: "chef",
    name: "Arjun Verma",
    role: "Kitchen & Catering",
    shift: "Evening Shift • 5 hrs",
    amount: "₹850",
    upi: "arjun@okicici",
    time: "Settled in 11s",
    avatar: "/images/worker-chef.png",
    bg: "bg-[#00C8FF]",
  },
  {
    id: "delivery",
    name: "Priya Nair",
    role: "Express Delivery",
    shift: "Day Route • 4 hrs",
    amount: "₹620",
    upi: "priya@ybl",
    time: "Settled in 9s",
    avatar: "/images/worker-delivery.png",
    bg: "bg-[#E100D6]",
  },
  {
    id: "tech",
    name: "Vikram Patel",
    role: "Field Technician",
    shift: "On-Site Setup • 6 hrs",
    amount: "₹1,150",
    upi: "vikram@okaxis",
    time: "Settled in 14s",
    avatar: "/images/worker-technician.png",
    bg: "bg-[#6D5DFC]",
  },
];

const payoutBenefits = [
  "Direct UPI & IMPS bank transfers",
  "Upfront shift pay shown before you accept",
  "Zero hidden deductions or joining fees",
];

const faqs = [
  {
    q: "How fast do I get paid on DBC.AI?",
    a: "Earnings are settled immediately after shift sign-off and can be withdrawn anytime via UPI or bank transfer.",
  },
  {
    q: "Is there any registration or platform fee?",
    a: "No. Joining DBC.AI is completely free for workers — you keep 100% of your displayed shift pay.",
  },
  {
    q: "Can I work only on weekends or evenings?",
    a: "Yes. You choose every shift you accept, with zero minimum weekly hour commitments.",
  },
  {
    q: "What documents do I need to start?",
    a: "Just a valid phone number, basic ID verification, and your UPI ID or bank account for instant payouts.",
  },
];

export function PayoutsFaqSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = livePayouts[activeIdx];
  return (
    <section
      id="payouts"
      className="relative overflow-hidden border-b border-border/70 bg-white/40 py-16 sm:py-24"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Instant Payouts + Real Worker Pill & Payout Card */}
        <div className="lg:col-span-5 space-y-6">
          <FadeIn>
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Instant Payouts
              </p>
              <span className="h-px w-12 bg-primary/40" />
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
              Your earnings, when you need them
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              No waiting for monthly payroll cycles. Track every rupee earned in
              real time and cash out directly to UPI.
            </p>

            <ul className="mt-5 space-y-2.5">
              {payoutBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-sm font-medium text-foreground"
                >
                  <span className="size-1.5 rounded-full bg-primary shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Interactive Live Settlement Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative pt-3"
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#E100D6]/12 via-[#6D5DFC]/12 to-[#00C8FF]/18 blur-xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-border/90 bg-white/95 shadow-[0_22px_55px_rgba(91,76,245,0.12)] backdrop-blur-xl">
              <div className="h-1.5 w-full bg-dbc-gradient" />

              <div className="p-5 sm:p-6 space-y-5">
                {/* Top Header + Live Indicator */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                      Instant UPI Settlement
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold text-primary">
                    <ShieldCheck className="size-3" />
                    0% Fee
                  </span>
                </div>

                {/* Animated Active Payout Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card p-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`relative size-14 shrink-0 overflow-hidden rounded-2xl ${current.bg} shadow-sm`}
                      >
                        <Image
                          src={current.avatar}
                          alt={current.name}
                          fill
                          className="object-cover object-top pt-1 scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-foreground">
                          {current.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {current.role}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-primary">
                          {current.shift}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-2xl font-extrabold tracking-tight text-dbc-gradient">
                        {current.amount}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <CheckCircle2 className="size-3" />
                        {current.time}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* 3-Step Settlement Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                    <span>Shift Signed Off</span>
                    <span>UPI Verified ({current.upi})</span>
                    <span className="font-semibold text-emerald-600 flex items-center gap-0.5">
                      Credited <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      key={`bar-${current.id}`}
                      initial={{ width: "25%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      className="h-full rounded-full bg-dbc-gradient"
                    />
                  </div>
                </div>

                {/* Worker Switcher Pills */}
                <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                    <Zap className="size-3.5 text-primary" />
                    Sample shifts:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {livePayouts.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(i)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          i === activeIdx
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "bg-secondary text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.role.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean Editorial FAQ */}
        <div id="faq" className="lg:col-span-7 lg:pl-6">
          <FadeIn className="mb-6">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Common Questions
              </p>
              <span className="h-px w-12 bg-primary/40" />
            </div>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Frequently asked questions
            </h3>
          </FadeIn>

          <div className="space-y-3.5">
            {faqs.map((item, idx) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-border/80 bg-white/80 p-5 backdrop-blur-xs transition-colors hover:border-primary/40"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 text-xs font-extrabold tracking-wider text-dbc-gradient shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      {item.q}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
