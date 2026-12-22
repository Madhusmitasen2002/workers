"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";

const metrics = [
  { value: "50,000+", label: "Active Workers" },
  { value: "7,000+", label: "Verified Partners" },
  { value: "95%", label: "Same-Day Payouts" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-transparent">
      {/* Top-left halftone dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-6 hidden grid-cols-6 gap-2 sm:grid"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-[#00C8FF]/55" />
        ))}
      </div>

      {/* Soft DBC.AI Gradient Mesh Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 size-[420px] rounded-full bg-[#E100D6]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 size-[520px] rounded-full bg-[#00C8FF]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 size-[380px] rounded-full bg-[#6D5DFC]/12 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Column: Preserved Copy + Animated Kinetic Accent + Metrics */}
        <div className="flex flex-col items-start gap-7 lg:col-span-6">
          <FadeIn delay={0.08}>
            <h1 className="text-4xl font-light leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Join{" "}
              <span className="font-extrabold text-dbc-gradient">
                DBC.AI
              </span>
              <br />
              <span>to earn extra income</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              Turn your spare hours into reliable extra cash. Pick up verified
              hospitality, warehouse, and delivery shifts around your
              schedule—with transparent rates and instant{" "}
              <span className="font-semibold text-foreground">₹</span> payouts.
            </p>
          </FadeIn>

          <FadeIn delay={0.24} className="flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="h-12 rounded-full bg-dbc-gradient px-8 text-sm font-semibold text-white shadow-md hover:opacity-95"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-7 text-sm font-medium"
              nativeButton={false}
              render={<Link href="#opportunities" />}
            >
              Explore Roles
            </Button>
          </FadeIn>

          {/* 3-Column Metrics */}
          <FadeIn
            delay={0.32}
            className="mt-4 grid w-full max-w-lg grid-cols-3 gap-6 pt-4"
          >
            {metrics.map((m) => (
              <div key={m.label}>
                <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.65rem]">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {m.label}
                </p>
              </div>
            ))}
          </FadeIn>
        </div>

        {/* Right Column: Staggered Real Worker Pill Collage with DBC.AI Theme Colors */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative flex w-full max-w-[640px] items-center justify-center gap-5 sm:gap-6 lg:justify-end">
            {/* Column 1: Tall Violet Pill + Magenta Oval */}
            <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative h-76 w-40 overflow-hidden rounded-full bg-[#6D5DFC] shadow-[0_18px_40px_rgba(109,93,252,0.28)] sm:h-96 sm:w-48"
              >
                <Image
                  src="/images/register-worker.png"
                  alt="DBC.AI warehouse and logistics worker"
                  fill
                  priority
                  className="object-cover object-top pt-4 scale-105"
                />
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative h-44 w-40 overflow-hidden rounded-full bg-[#E100D6] shadow-[0_18px_40px_rgba(225,0,214,0.24)] sm:h-56 sm:w-48"
              >
                <Image
                  src="/images/worker-hospitality.png"
                  alt="DBC.AI hospitality and retail worker"
                  fill
                  priority
                  className="object-cover object-top pt-3 scale-105"
                />
              </motion.div>
            </div>

            {/* Column 2: Cyan Oval + Tall Gradient Pill */}
            <div className="relative z-10 mt-10 flex flex-col gap-5 sm:gap-6">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative h-44 w-40 overflow-hidden rounded-full bg-[#00C8FF] shadow-[0_18px_40px_rgba(0,200,255,0.26)] sm:h-56 sm:w-48"
              >
                <Image
                  src="/images/worker-chef.png"
                  alt="DBC.AI chef and kitchen specialist"
                  fill
                  priority
                  className="object-cover object-top pt-3 scale-105"
                />
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative h-76 w-40 overflow-hidden rounded-full bg-gradient-to-b from-[#5B4CF5] to-[#00C8FF] shadow-[0_18px_40px_rgba(91,76,245,0.28)] sm:h-96 sm:w-48"
              >
                <Image
                  src="/images/worker-technician.png"
                  alt="DBC.AI technician and maintenance worker"
                  fill
                  priority
                  className="object-cover object-top pt-4 scale-105"
                />
              </motion.div>
            </div>

            {/* Column 3: 5th Real Worker Pill partially clipped off right edge */}
            <div className="hidden sm:flex flex-col self-center -mr-28 lg:-mr-36">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative h-84 w-48 overflow-hidden rounded-full bg-gradient-to-b from-[#E100D6] via-[#6D5DFC] to-[#00C8FF] shadow-[0_18px_40px_rgba(109,93,252,0.24)] sm:h-96"
              >
                <Image
                  src="/images/worker-delivery.png"
                  alt="DBC.AI delivery and logistics worker"
                  fill
                  priority
                  className="object-cover object-top pt-4 scale-105"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
