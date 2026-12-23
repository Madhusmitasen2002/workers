"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";

const faqCategories = [
  {
    id: "all",
    label: "Getting started with DBC.AI",
    title: "Getting started with DBC.AI",
    items: [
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
    ],
  },
  {
    id: "shifts",
    label: "Shifts & Availability",
    title: "Shifts & Availability",
    items: [
      {
        q: "Can I work only on weekends or evenings?",
        a: "Yes. You choose every shift you accept, with zero minimum weekly hour commitments.",
      },
      {
        q: "What documents do I need to start?",
        a: "Just a valid phone number, basic ID verification, and your UPI ID or bank account for instant payouts.",
      },
    ],
  },
  {
    id: "payouts",
    label: "Payouts on DBC.AI",
    title: "Payouts on DBC.AI",
    items: [
      {
        q: "How fast do I get paid on DBC.AI?",
        a: "Earnings are settled immediately after shift sign-off and can be withdrawn anytime via UPI or bank transfer.",
      },
      {
        q: "Is there any registration or platform fee?",
        a: "No. Joining DBC.AI is completely free for workers — you keep 100% of your displayed shift pay.",
      },
    ],
  },
  {
    id: "verification",
    label: "Verification & Support",
    title: "Verification & Support",
    items: [
      {
        q: "What documents do I need to start?",
        a: "Just a valid phone number, basic ID verification, and your UPI ID or bank account for instant payouts.",
      },
      {
        q: "Is there any registration or platform fee?",
        a: "No. Joining DBC.AI is completely free for workers — you keep 100% of your displayed shift pay.",
      },
    ],
  },
];

export function PayoutsFaqSection() {
  const [activeFaqTab, setActiveFaqTab] = useState(faqCategories[0].id);

  const currentCategory =
    faqCategories.find((c) => c.id === activeFaqTab) ?? faqCategories[0];

  return (
    <section
      id="faq"
      className="border-b border-border/70 bg-white/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Row: Left Heading + Right Illustration */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              DBC.AI <span className="text-dbc-gradient">FAQ</span>
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Frequently asked questions about shifts, verification, and instant
              payouts on DBC.AI.
            </p>
            <div className="pt-1 text-xs text-muted-foreground sm:text-sm">
              <p>Already have a DBC.AI profile?</p>
              <p>
                Sign in to manage shifts or{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-primary underline underline-offset-4 hover:opacity-80"
                >
                  Create your account
                </Link>
                .
              </p>
            </div>
          </FadeIn>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <Image
              src="/images/faq-workers-chat.png"
              alt="DBC.AI workers discussing shift details and payouts"
              width={1029}
              height={589}
              className="h-auto w-full max-w-[460px] object-contain"
            />
          </motion.div>
        </div>

        {/* Bottom Row: Left Vertical Category Tabs + Right White Q&A Card */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <nav aria-label="FAQ categories" className="lg:col-span-3 space-y-1">
            {faqCategories.map((cat) => {
              const isActive = cat.id === activeFaqTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFaqTab(cat.id)}
                  className={`w-full border-l-2 py-2.5 pl-4 text-left text-sm transition-colors ${
                    isActive
                      ? "border-primary font-bold text-foreground"
                      : "border-border font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          <div className="lg:col-span-9 rounded-2xl border border-border/80 bg-white p-8 shadow-[0_14px_45px_rgba(15,23,42,0.06)] sm:p-10">
            <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl mb-7">
              {currentCategory.title}
            </h3>

            <div className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
              {currentCategory.items.map((item) => (
                <div key={item.q} className="space-y-2">
                  <h4 className="text-sm font-bold text-foreground sm:text-[15px]">
                    {item.q}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
