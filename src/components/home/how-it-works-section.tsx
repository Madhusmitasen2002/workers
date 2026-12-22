"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Sign up in under 3 minutes with your phone number and basic skills — no lengthy resumes required.",
    detail: "Phone • Location • Skills",
  },
  {
    number: "02",
    title: "Choose your shift",
    description:
      "Browse verified hospitality, warehouse, and delivery shifts near you that fit your spare hours.",
    detail: "Upfront pay shown before accepting",
  },
  {
    number: "03",
    title: "Get paid instantly",
    description:
      "Complete your shift and receive direct payouts to your UPI or bank account with zero platform fees.",
    detail: "Same-day UPI & IMPS settlement",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-b border-border/70 bg-transparent py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-12 max-w-xl">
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-white/75 p-7 backdrop-blur-xs transition-all hover:border-primary/40 hover:bg-white/90 hover:shadow-[0_14px_34px_rgba(91,76,245,0.08)]"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-dbc-gradient opacity-70" />

              <div>
                <span className="text-4xl font-extrabold tracking-tight text-dbc-gradient">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              <p className="mt-6 border-t border-border/70 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
