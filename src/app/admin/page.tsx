import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { desc } from 'drizzle-orm'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { db } from '@/db'
import { user } from '@/db/schema'
import { requireAdmin } from '@/lib/auth-guard'
import { SHIFT_PREFERENCES, WORK_CATEGORIES } from '@/lib/validators/auth'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Admin Overview — Kaam Pay Workspace',
  description: 'Overview of registered workers, category breakdown, and recent sign-ups.',
}

async function AdminOverviewContent() {
  const session = await requireAdmin()

  const rows = await db.select().from(user).orderBy(desc(user.createdAt))

  const totalUsers = rows.length
  const workers = rows.filter((u) => u.role === 'worker')
  const adminsCount = totalUsers - workers.length
  const completedWorkers = workers.filter((u) => u.profileCompleted).length
  const completionRate =
    workers.length > 0 ? Math.round((completedWorkers / workers.length) * 100) : 0

  const categoryCounts = WORK_CATEGORIES.map((cat) => ({
    ...cat,
    count: workers.filter((u) => u.workCategory === cat.value).length,
  }))

  const shiftCounts = SHIFT_PREFERENCES.map((shift) => ({
    ...shift,
    count: workers.filter((u) => u.shiftPreference === shift.value).length,
  }))

  const recentUsers = rows.slice(0, 5)

  return (
      <div className="space-y-8">
        {/* Admin Console Banner */}
        <section className="rounded-2xl border border-border bg-secondary p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary mb-2">
              <ShieldCheck className="size-3.5" />
              Admin Console • {session.user.name}
            </div>
            <h1 className="font-slab text-distressed text-3xl sm:text-4xl font-black tracking-tight text-foreground">
              Workspace Overview
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-muted-foreground max-w-xl">
              Monitor worker registrations, profile readiness, and workforce distribution across categories and shifts.
            </p>
          </div>

          <Button
            size="lg"
            className="h-11 px-5 font-semibold shrink-0"
            nativeButton={false}
            render={<Link href="/admin/users" />}
          >
            View All Users
            <ArrowRight className="size-4" />
          </Button>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Users</span>
              <Users className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">{totalUsers}</p>
            <p className="mt-1 text-xs text-muted-foreground">All registered accounts</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">Workers</span>
              <Briefcase className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">{workers.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Active worker sign-ups</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">Verified Profiles</span>
              <CheckCircle2 className="size-4 text-[#4D7C4F]" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">{completedWorkers}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {completionRate}% worker completion rate
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-semibold uppercase tracking-wider">Admins</span>
              <ShieldCheck className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-slab text-3xl font-black text-foreground">{adminsCount}</p>
            <p className="mt-1 text-xs text-muted-foreground">Platform administrators</p>
          </div>
        </section>

        {/* Category & Shift Distribution */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-slab text-xl font-black text-foreground mb-4">
              Workers by Category
            </h2>
            <div className="space-y-3.5">
              {categoryCounts.map((cat) => {
                const pct =
                  workers.length > 0 ? Math.round((cat.count / workers.length) * 100) : 0
                return (
                  <div key={cat.value}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-foreground">{cat.label}</span>
                      <span className="text-muted-foreground font-medium">
                        {cat.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-slab text-xl font-black text-foreground mb-4">
              Shift Availability
            </h2>
            <div className="space-y-4">
              {shiftCounts.map((shift) => {
                const pct =
                  workers.length > 0 ? Math.round((shift.count / workers.length) * 100) : 0
                return (
                  <div
                    key={shift.value}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-bold text-foreground">{shift.label}</p>
                        <p className="text-xs text-muted-foreground">{shift.hours}</p>
                      </div>
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                        {shift.count} workers
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Recent Sign-Ups */}
        <section className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-slab text-xl font-black text-foreground">Recent Sign-Ups</h2>
              <p className="text-xs text-muted-foreground">Latest 5 accounts registered</p>
            </div>
            <Link
              href="/admin/users"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View all users
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {recentUsers.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No users registered yet.
              </p>
            ) : (
              recentUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-foreground">{u.name}</p>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                        {u.role}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {u.email}
                      {u.city ? ` • ${u.city}, ${u.state}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    {u.profileCompleted ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#4D7C4F]">
                        <CheckCircle2 className="size-3.5" />
                        Complete
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <Clock className="size-3.5" />
                        Incomplete
                      </span>
                    )}
                    <span className="text-muted-foreground">
                      {u.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
  )
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">Loading admin overview...</p>
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  )
}
