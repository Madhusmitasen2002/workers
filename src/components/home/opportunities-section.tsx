"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const roles = [
  {
    title: "Chefs & Cooks",
    description: "Prepare quality food for kitchens, events, and cafes.",
    image: "/images/eligibility/chef.png",
  },
  {
    title: "Delivery Partners",
    description: "Complete fast local deliveries on flexible routes.",
    image: "/images/eligibility/delivery.png",
  },
  {
    title: "Warehouse Staff",
    description: "Handle packing, sorting, and dispatch shifts.",
    image: "/images/eligibility/warehouse.png",
  },
  {
    title: "Electricians",
    description: "Take on verified installation and repair assignments.",
    image: "/images/eligibility/electrician.png",
  },
  {
    title: "Plumbers",
    description: "Fix and maintain residential and commercial sites.",
    image: "/images/eligibility/plumber.png",
  },
  {
    title: "Carpenters",
    description: "Build, assemble, and repair on your own schedule.",
    image: "/images/eligibility/carpenter.png",
  },
  {
    title: "Cleaners",
    description: "Keep homes, offices, and venues spotless.",
    image: "/images/eligibility/cleaner.png",
  },
  {
    title: "Drivers",
    description: "Earn steady income driving across your city.",
    image: "/images/eligibility/driver.png",
  },
  {
    title: "Helpers & Laborers",
    description: "Support active local teams and event setups.",
    image: "/images/eligibility/helper.png",
  },
  {
    title: "Technicians",
    description: "Install, troubleshoot, and maintain equipment.",
    image: "/images/eligibility/technician.png",
  },
  {
    title: "Home Service Experts",
    description: "Accept on-demand visits near your location.",
    image: "/images/eligibility/homeservice.png",
  },
];

const showcaseWorkers = [
  { src: "/images/worker-delivery.png", alt: "Delivery partner", bg: "bg-[#6D5DFC]", height: "h-40 sm:h-48", offset: "mb-0" },
  { src: "/images/worker-chef.png", alt: "Chef and cook", bg: "bg-[#00C8FF]", height: "h-44 sm:h-52", offset: "mb-4" },
  { src: "/images/register-worker.png", alt: "Warehouse staff", bg: "bg-gradient-to-b from-[#5B4CF5] to-[#00C8FF]", height: "h-52 sm:h-60", offset: "mb-0" },
  { src: "/images/worker-hospitality.png", alt: "Hospitality professional", bg: "bg-[#E100D6]", height: "h-44 sm:h-52", offset: "mb-4" },
  { src: "/images/worker-technician.png", alt: "Technician", bg: "bg-[#3B82F6]", height: "h-40 sm:h-48", offset: "mb-0" },
];

export function OpportunitiesSection() {
  return (
    <section
      id="opportunities"
      className="relative overflow-hidden border-b border-border/70 bg-transparent py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Cohesive Real Worker Pill Row */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 mb-12">
          <div className="lg:col-span-5">
            <FadeIn>
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Eligibility
                </p>
                <span className="h-px w-12 bg-primary/40" />
              </div>
              <h2 className="mt-2.5 text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Who can join?
              </h2>
              <p className="mt-1.5 text-2xl font-extrabold leading-[1.15] tracking-tight text-dbc-gradient sm:text-[1.95rem]">
                A wide range of professionals are eligible!
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Whether you&apos;re a skilled technician or a service expert,
                pick verified shifts that match your experience and availability.
              </p>
            </FadeIn>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-center gap-2.5 sm:gap-3.5 lg:col-span-7 lg:justify-end"
          >
            {showcaseWorkers.map((worker) => (
              <div
                key={worker.alt}
                className={`relative w-16 overflow-hidden rounded-full sm:w-24 md:w-26 ${worker.bg} ${worker.height} ${worker.offset} shadow-[0_14px_30px_rgba(91,76,245,0.2)]`}
              >
                <Image
                  src={worker.src}
                  alt={worker.alt}
                  fill
                  className="object-cover object-top pt-2 scale-105"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Clean Editorial 4x3 Role Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, idx) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.22) }}
              className="group flex items-center gap-4 rounded-2xl border border-border/80 bg-white/75 p-4 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white/95 hover:shadow-[0_12px_30px_rgba(91,76,245,0.08)]"
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-secondary ring-1 ring-primary/15">
                <Image
                  src={role.image}
                  alt={role.title}
                  width={112}
                  height={112}
                  className="size-full object-contain object-bottom pt-1"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold text-foreground">
                  {role.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {role.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* 12th Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.26 }}
            className="flex flex-col justify-between rounded-2xl border border-dashed border-primary/40 bg-secondary/70 p-5 backdrop-blur-xs transition-all hover:border-primary hover:bg-secondary/90"
          >
            <div>
              <p className="text-[11px] font-bold tracking-widest text-primary mb-3">
                12+
              </p>
              <h3 className="text-[15px] font-bold text-foreground">
                And Many More
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                If you have a practical skill, there is a place for you here.
              </p>
            </div>
            <Link
              href="/signup"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline underline-offset-4"
            >
              Register your skill
              <ArrowRight className="size-3.5" />
            </Link>
          </motion.div>
        </div>

        <FadeIn className="mt-12 flex justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-full bg-dbc-gradient px-8 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95"
          >
            Start Earning Today
            <ArrowRight className="size-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
