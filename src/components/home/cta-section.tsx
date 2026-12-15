"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="join" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[#FAF5EB] px-6 pt-10 shadow-sm sm:px-12 sm:pt-12 lg:px-16">
          {/* Top-left & top-right halftone dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 top-6 hidden grid-cols-5 gap-2 sm:grid"
          >
            {Array.from({ length: 15 }).map((_, i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-foreground/20"
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 top-6 hidden grid-cols-5 gap-2 sm:grid"
          >
            {Array.from({ length: 15 }).map((_, i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-[#E5A922]/75"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTA */}
            <FadeIn className="pb-10 lg:col-span-7 lg:pb-12">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Get Started
                </p>
                <span className="h-px w-12 bg-primary/50" />
              </div>

              <h2 className="font-slab text-distressed mt-3 text-3xl font-black leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Ready to earn extra cash with{" "}
                <span className="text-primary">Kaam Pay Workspace?</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Join thousands of workers picking up flexible shifts and getting
                paid the same day.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  className="h-11 px-7 text-sm font-semibold"
                  nativeButton={false}
                  render={<Link href="/signup" />}
                >
                  Create Free Account
                  <ArrowRight className="size-4" />
                </Button>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
                  <CheckCircle2 className="size-4 text-[#4D7C4F]" />
                  <span>Free to join • Instant UPI payouts</span>
                </div>
              </div>
            </FadeIn>

            {/* Right Sketchy Collage Illustration */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative flex items-end justify-center lg:col-span-5"
            >
              {/* Dark halftone dots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-2 hidden grid-cols-4 gap-2 sm:grid"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className="size-1.5 rounded-full bg-foreground/75"
                  />
                ))}
              </div>

              {/* Terracotta sparks */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                className="pointer-events-none absolute right-2 top-2 hidden size-9 text-primary sm:block"
                fill="currentColor"
              >
                <path d="M7 14 L18 5 L15 12 Z" />
                <path d="M12 22 L32 16 L28 23 Z" />
                <path d="M9 29 L24 31 L20 36 Z" />
              </svg>

              {/* Golden circle backdrop */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 size-60 rounded-full bg-[#F3B736]/90 sm:size-72"
              />

              <Image
                src="/images/cta-worker.png"
                alt="Smiling Kaam Pay Workspace worker giving thumbs up"
                width={846}
                height={907}
                className="relative z-10 h-auto w-full max-w-[320px] object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
