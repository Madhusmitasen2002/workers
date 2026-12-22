"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";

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

          {/* Real Worker Pill + Live Payout Chip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative flex items-end gap-5 pt-2"
          >
            <div className="relative h-64 w-44 shrink-0 overflow-hidden rounded-full bg-[#00C8FF] shadow-[0_18px_40px_rgba(0,200,255,0.25)]">
              <Image
                src="/images/worker-chef.png"
                alt="DBC.AI worker receiving instant UPI payout"
                fill
                className="object-cover object-top pt-3 scale-105"
              />
            </div>

            <div className="mb-4 flex-1 overflow-hidden rounded-2xl border border-border/80 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm">
              <div className="h-1 w-full bg-dbc-gradient" />
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Payout
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Settled
                  </span>
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-foreground">
                  ₹850
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Direct UPI • Same day
                </p>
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
