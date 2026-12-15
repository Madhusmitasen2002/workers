"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, ShieldCheck, Zap } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";

const highlights = [
  { icon: Zap, label: "Instant ₹ UPI Payouts" },
  { icon: Clock, label: "Flexible Part-Time Shifts" },
  { icon: ShieldCheck, label: "Verified Workplaces" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Top-left & top-right halftone dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-6 hidden grid-cols-6 gap-2 sm:grid"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-[#E5A922]/75" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-6 hidden grid-cols-6 gap-2 sm:grid"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-foreground/20" />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Column: Slab-Serif Headline + Supporting Copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <FadeIn delay={0.12}>
            <h1 className="font-slab text-distressed mb-4 origin-top-left scale-y-[1.18] text-4xl font-black leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Join <span className="text-primary">Kaam Pay Workspace</span> to earn
              extra income
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Turn your spare hours into reliable extra cash. Pick up verified
              hospitality, warehouse, and delivery shifts around your
              schedule—with transparent rates and instant{" "}
              <span className="font-semibold text-foreground">₹</span> payouts.
            </p>
          </FadeIn>

          <FadeIn delay={0.28} className="flex flex-wrap items-center gap-3.5">
            <Button
              size="lg"
              className="h-11 px-6 text-sm font-semibold"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Start Earning Today
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-6 text-sm font-medium"
              nativeButton={false}
              render={<Link href="#opportunities" />}
            >
              Explore Opportunities
            </Button>
          </FadeIn>

          <FadeIn
            delay={0.35}
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm text-foreground/80"
              >
                <item.icon className="size-4 text-primary" />
                <span>{item.label}</span>
              </div>
            ))}
          </FadeIn>
        </div>

        {/* Right Column: Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <div className="relative w-full max-w-[620px]">
            <Image
              src="/images/hero-workers-clean.png"
              alt="Kaam Pay Workspace workers earning extra side income"
              width={1024}
              height={765}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
