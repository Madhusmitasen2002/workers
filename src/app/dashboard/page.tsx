import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User as UserIcon,
  Zap,
} from 'lucide-react'
import { requireAuth } from '@/lib/auth-guard'
import { Button } from '@/components/ui/button'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'

export const metadata: Metadata = {
  title: 'Dashboard — AiPay Workspace',
  description: 'Manage your shifts, profile details, and instant UPI payouts.',
}

async function DashboardContent() {
  const session = await requireAuth()
  const { user } = session

  const fullAddress = [
    user.addressLine1,
    user.addressLine2,
    user.city,
    user.state,
    user.postalCode,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <DashboardShell user={user}>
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

        {/* Worker Profile Details */}
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-slab text-2xl font-black text-foreground">
              Your Profile Details
            </h2>
            <Link
              href="/dashboard/profile"
              className="text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Update in 3 parts →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <UserIcon className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Full Name &amp; Role
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.name}{' '}
                  <span className="ml-1.5 rounded-full bg-secondary px-2 py-0.5 text-[11px] uppercase text-muted-foreground">
                    {user.role}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Mail className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email Address
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Phone className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Phone Number
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.phoneNumber || 'Not provided'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Work Category &amp; Shift
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground capitalize">
                  {[user.workCategory, user.shiftPreference ? `${user.shiftPreference} shift` : null]
                    .filter(Boolean)
                    .join(' • ') || 'Not set'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <MapPin className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Address
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {fullAddress || 'Not provided'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <CreditCard className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  UPI ID
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {user.upiId || 'Not added yet'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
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
