import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { requireAuth } from '@/lib/auth-guard'
import { SHIFT_PREFERENCES } from '@/lib/validators/auth'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Dashboard — Kaam Pay Workspace',
  description: 'Manage your shifts, profile details, and instant UPI payouts.',
}

async function DashboardContent() {
  const session = await requireAuth()
  const { user } = session

  const shiftInfo = SHIFT_PREFERENCES.find((s) => s.value === user.shiftPreference)

  return (
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="rounded-2xl border border-border bg-secondary p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-1.5">
                {user.role === 'admin' ? 'Admin & Worker Dashboard' : 'Worker Dashboard'}
              </p>
              <h1 className="font-slab text-distressed text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Welcome, {user.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xl">
                {user.profileCompleted
                  ? 'Your profile is complete. Browse verified shifts around your schedule and get instant UPI payouts.'
                  : 'Complete your 3-part worker profile to unlock shift matching and instant UPI payouts.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                size="lg"
                variant={user.profileCompleted ? 'outline' : 'default'}
                className="h-11 px-5 font-semibold"
                nativeButton={false}
                render={<Link href="/dashboard/profile" />}
              >
                {user.profileCompleted ? 'Edit Profile' : 'Complete Profile'}
                <ArrowRight className="size-4" />
              </Button>
              {user.role === 'admin' && (
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 px-5 font-semibold border-primary/40 text-primary hover:bg-primary/10"
                  nativeButton={false}
                  render={<Link href="/admin" />}
                >
                  <ShieldCheck className="size-4" />
                  Admin Panel
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Earnings
              </span>
              <IndianRupee className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">₹0</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Complete your first shift to start earning
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Completed Shifts
              </span>
              <Briefcase className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">0</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Flexible part-time &amp; weekend shifts
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Payout Speed
              </span>
              <Zap className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">
              Instant
            </p>
            <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-[#4D7C4F]" />
              {user.upiId ? `Linked to ${user.upiId}` : 'Add UPI ID in your profile'}
            </p>
          </div>
        </section>

        {/* Your Next Work Schedule */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-slab text-2xl font-black text-foreground">
                Your Next Work Schedule
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Upcoming shift availability based on your work preferences
              </p>
            </div>
            <span
              className={
                user.profileCompleted
                  ? 'inline-flex items-center gap-1.5 rounded-full bg-[#4D7C4F]/15 px-3 py-1 text-xs font-semibold text-[#4D7C4F]'
                  : 'inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary'
              }
            >
              <Calendar className="size-3.5" />
              {user.profileCompleted ? 'Ready for Shifts' : 'Profile Incomplete'}
            </span>
          </div>

          <div className="rounded-xl border border-border bg-background p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground capitalize">
                  <Briefcase className="size-3.5 text-primary" />
                  {user.workCategory || 'Category not set'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground">
                  <Clock className="size-3.5 text-primary" />
                  {shiftInfo
                    ? `${shiftInfo.label} ${shiftInfo.hours}`
                    : user.shiftPreference || 'Flexible shift'}
                </span>
                {(user.city || user.state) && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground">
                    <MapPin className="size-3.5 text-primary" />
                    {[user.city, user.state].filter(Boolean).join(', ')}
                  </span>
                )}
              </div>

              <p className="text-sm text-muted-foreground">
                {user.profileCompleted
                  ? 'No shift is assigned yet. Once a local business confirms your slot, your shift date, site address, and payout rate will appear here.'
                  : 'Complete your 3-part profile (including emergency contact and UPI ID) so we can match and assign your next shift.'}
              </p>
            </div>

            {!user.profileCompleted && (
              <Button
                size="sm"
                className="shrink-0 font-semibold"
                nativeButton={false}
                render={<Link href="/dashboard/profile" />}
              >
                Complete Profile
                <ArrowRight className="size-3.5" />
              </Button>
            )}
          </div>
        </section>
      </div>
  )
}

function DashboardFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-sm font-medium text-muted-foreground">
        Loading your workspace...
      </p>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  )
}
