"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const roles = [
  {
    title: "Chefs & Cooks",
    description: "Prepare delicious food and earn extra income.",
    image: "/images/eligibility/chef.png",
  },
  {
    title: "Delivery Partners",
    description: "Deliver happiness in your area.",
    image: "/images/eligibility/delivery.png",
  },
  {
    title: "Warehouse Staff",
    description: "Manage and move with ease.",
    image: "/images/eligibility/warehouse.png",
  },
  {
    title: "Electricians",
    description: "Power up your skills and get work.",
    image: "/images/eligibility/electrician.png",
  },
  {
    title: "Plumbers",
    description: "Fix and maintain with confidence.",
    image: "/images/eligibility/plumber.png",
  },
  {
    title: "Carpenters",
    description: "Build a better future.",
    image: "/images/eligibility/carpenter.png",
  },
  {
    title: "Cleaners",
    description: "Keep spaces clean and earn.",
    image: "/images/eligibility/cleaner.png",
  },
  {
    title: "Drivers",
    description: "Drive your skills for more income.",
    image: "/images/eligibility/driver.png",
  },
  {
    title: "Helpers & Laborers",
    description: "Support with your hard work.",
    image: "/images/eligibility/helper.png",
  },
  {
    title: "Technicians",
    description: "Solve, maintain, and earn more.",
    image: "/images/eligibility/technician.png",
  },
  {
    title: "Home Service Experts",
    description: "Service at your convenience.",
    image: "/images/eligibility/homeservice.png",
  },
];

function HalftoneDots({
  cols = 6,
  rows = 3,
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

export function OpportunitiesSection() {
  return (
    <section
      id="opportunities"
      className="relative overflow-hidden border-b border-border bg-[#FAF5EB] py-16 sm:py-20"
    >
      {/* Top-left & top-right halftone dots */}
      <HalftoneDots
        cols={5}
        rows={3}
        dotClass="bg-[#E5A922]/80"
        className="pointer-events-none absolute left-8 top-6 hidden sm:grid"
      />
      <HalftoneDots
        cols={6}
        rows={3}
        dotClass="bg-[#E5A922]/80"
        className="pointer-events-none absolute right-8 top-6 hidden sm:grid"
      />

      {/* Bottom-left yellow dots & bottom-right soft curve */}
      <HalftoneDots
        cols={6}
        rows={3}
        dotClass="bg-[#E5A922]/80"
        className="pointer-events-none absolute bottom-6 left-8 hidden sm:grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-[#EFE7D6]/80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Headline + Right 5-Worker Team */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="relative pb-4 lg:col-span-5">
            <FadeIn>
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Eligibility
                </p>
                <span className="h-px w-12 bg-primary/50" />
              </div>
              <h2 className="font-slab text-distressed mt-2.5 text-4xl font-black leading-[1.05] tracking-tight text-foreground sm:text-5xl">
                Who can join?
              </h2>
              <p className="font-slab text-distressed mt-1 text-2xl font-black leading-[1.12] tracking-tight text-primary sm:text-[2rem]">
                A wide range of professionals are eligible!
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Whether you&apos;re a skilled professional or a service expert,
                find opportunities that match your expertise.
              </p>
            </FadeIn>

            {/* Curved arrow pointing down to grid */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 52"
              fill="none"
              className="mt-2 hidden h-10 w-7 text-primary lg:block"
            >
              <path
                d="M18 4 C 6 16, 8 34, 22 46"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M14 44 L23 47 L22 38"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Right: Golden Circle + Halftone Dots + 5 Workers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative flex items-end justify-center lg:col-span-7"
          >
            {/* Decorative halftone dots & sparks */}
            <HalftoneDots
              cols={7}
              rows={3}
              dotClass="bg-foreground/75"
              className="absolute left-8 top-4 hidden sm:grid"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="absolute left-0 top-12 hidden size-8 -scale-x-100 text-primary sm:block"
              fill="currentColor"
            >
              <path d="M7 14 L18 5 L15 12 Z" />
              <path d="M12 22 L32 16 L28 23 Z" />
              <path d="M9 29 L24 31 L20 36 Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="absolute right-2 top-4 hidden size-8 text-primary sm:block"
              fill="currentColor"
            >
              <path d="M7 14 L18 5 L15 12 Z" />
              <path d="M12 22 L32 16 L28 23 Z" />
              <path d="M9 29 L24 31 L20 36 Z" />
            </svg>

            {/* Golden circle backdrop */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 size-56 rounded-full bg-[#F3B736]/90 sm:size-64"
            />

            <Image
              src="/images/eligibility/team-sketch.png"
              alt="Diverse Indian professionals eligible for Kaam Pay Workspace"
              width={1376}
              height={710}
              className="relative z-10 h-auto w-full max-w-[600px] object-contain"
            />
          </motion.div>
        </div>

        {/* 4x3 Role Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, idx) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              className="flex items-center gap-3.5 rounded-xl border border-border bg-[#FDFBF7] px-4 py-3 shadow-2xs transition-colors hover:border-primary/40"
            >
              <div className="relative flex size-16 shrink-0 items-end justify-center">
                <span className="absolute inset-0 rounded-full bg-[#F3B736]/90" />
                <Image
                  src={role.image}
                  alt={role.title}
                  width={160}
                  height={160}
                  className="relative z-10 h-[68px] w-[68px] rounded-b-full object-contain object-bottom"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-foreground">
                  {role.title}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                  {role.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* 12th Card: And Many More... */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.32 }}
            className="flex items-center gap-3.5 rounded-xl border border-border bg-[#FDFBF7] px-4 py-3 shadow-2xs transition-colors hover:border-primary/40"
          >
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-xs">
              <Plus className="size-7 stroke-[2.5]" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-foreground">
                And Many More...
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                If you have a skill, you belong here.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Centered Pill CTA */}
        <FadeIn className="mt-10 flex justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-full border border-primary/70 bg-transparent px-7 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Start Earning Today
            <ArrowRight className="size-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
