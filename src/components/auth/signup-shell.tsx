import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IndianRupee, ShieldCheck, TrendingUp, Zap } from 'lucide-react'

const BENEFITS = [
  {
    icon: ShieldCheck,
    line1: 'Verified',
    line2: 'Opportunities',
  },
  {
    icon: Zap,
    line1: 'Timely',
    line2: 'Payments',
  },
  {
    icon: TrendingUp,
    line1: 'Build a Better',
    line2: 'Future',
  },
] as const

/** Detailed 2-column registration layout matching the Kaam Pay Workspace reference design. */
export function SignupShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#FCF5EC] text-[#2C2620] font-sans selection:bg-[#D9531E] selection:text-white">
      {/* Soft Organic Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[36%] size-80 rounded-full bg-[#F5E4D0]/70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 size-96 rounded-full bg-[#F5E4D0]/60 blur-2xl"
      />

      {/* Subtle Halftone Dot Grid (right side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 grid-cols-3 gap-2 opacity-25 xl:grid"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-[#D9531E]/60" />
        ))}
      </div>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 pb-2 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#D9531E] text-white shadow-sm transition-transform group-hover:scale-105">
            <IndianRupee className="size-4 stroke-[2.5]" />
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold tracking-tight text-[#D9531E]">
              Kaam Pay
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A6F64]">
              Workspace
            </span>
          </div>
        </Link>
      </header>

      {/* Main 2-Column Content */}
      <main className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:gap-14 xl:gap-20 lg:py-8">
        {/* Left Column: Branding, Benefits, Worker Hero & Callout */}
        <section className="lg:col-span-5 flex flex-col justify-between pt-2 lg:pt-5 lg:pr-2">
          <div>
            <h1 className="text-[2.15rem] sm:text-[2.5rem] font-extrabold leading-[1.12] tracking-tight text-[#2C2620]">
              Join <span className="text-[#D9531E]">Kaam Pay Workspace</span>{' '}
              to find work and earn income
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5E564C] sm:text-[15px]">
              Register as a worker and get access to verified work opportunities
              — from local businesses and partners.
            </p>

            {/* 3 Feature Badges */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {BENEFITS.map(({ icon: Icon, line1, line2 }) => (
                <div key={line1} className="flex items-center gap-2.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FDECE2] text-[#D9531E] shadow-2xs">
                    <Icon className="size-4" />
                  </span>
                  <div className="text-xs font-semibold leading-tight text-[#3A322B]">
                    <p>{line1}</p>
                    <p>{line2}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worker Portrait + Moon, Mountains & Village Scene + Handwritten Callout */}
          <div className="relative mt-4 hidden lg:block">
            {/* Moon, Mountains & Indian Village Background Scene */}
            <Image
              src="/images/register-backdrop.jpg"
              alt=""
              width={1013}
              height={757}
              priority
              unoptimized
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 -left-4 w-[104%] max-w-none h-auto object-contain mix-blend-multiply opacity-95 select-none [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
            />

            <div className="relative z-10 flex items-end gap-2 pt-8">
              <div className="relative w-64 shrink-0">
                <Image
                  src="/images/register-worker.png"
                  alt="Smiling Kaam Pay Workspace worker in safety vest"
                  width={689}
                  height={1060}
                  priority
                  className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(44,38,32,0.12)] select-none"
                />
              </div>

              {/* Handwritten Callout */}
              <div className="pb-36 -ml-3">
                <div className="relative inline-block -rotate-4">
                  <div className="flex items-start gap-1.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-5 text-[#D9531E] mt-1"
                      fill="none"
                    >
                      <path
                        d="M11 4L13 10M4 9L10 12M3 16L9 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="font-[family-name:var(--font-script)] text-[1.95rem] leading-[1.05] font-bold text-[#3A322B]">
                      <p>Your Skills.</p>
                      <p className="text-[#D9531E]">Our Support.</p>
                    </div>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 160 16"
                    className="mt-1 ml-6 w-36 text-[#D9531E]"
                    fill="none"
                  >
                    <path
                      d="M4 11c42-6 96-7 152-3"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Elevated Registration Card */}
        <section className="lg:col-span-7">{children}</section>
      </main>
    </div>
  )
}
