"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="join" className="bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-white/75 px-6 pt-10 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:px-12 sm:pt-12 lg:px-16">
          <div className="absolute inset-x-0 top-0 h-1 bg-dbc-gradient" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTA */}
            <FadeIn className="pb-10 lg:col-span-7 lg:pb-12">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Get Started
                </p>
                <span className="h-px w-12 bg-primary/40" />
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Ready to earn extra cash with{" "}
                <span className="text-dbc-gradient">DBC.AI?</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Join thousands of workers picking up flexible shifts and getting
                paid the same day.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  size="lg"
                  className="h-12 rounded-full bg-dbc-gradient px-8 text-sm font-semibold text-white shadow-md hover:opacity-95"
                  nativeButton={false}
                  render={<Link href="/signup" />}
                >
                  Create Free Account
                  <ArrowRight className="size-4" />
                </Button>
                <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                  Free to join • Instant UPI payouts
                </p>
              </div>
            </FadeIn>

            {/* Right Real Worker Portrait matching HeroSection */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative flex items-end justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative h-72 w-56 overflow-hidden rounded-t-full bg-gradient-to-b from-[#6D5DFC] via-[#5B4CF5] to-[#00C8FF] shadow-[0_18px_40px_rgba(91,76,245,0.25)] sm:h-80 sm:w-64">
                <Image
                  src="/images/worker-delivery.png"
                  alt="Smiling DBC.AI worker ready for shifts"
                  fill
                  className="object-cover object-top pt-4 scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
