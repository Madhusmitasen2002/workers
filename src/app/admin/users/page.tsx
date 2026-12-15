import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { desc } from 'drizzle-orm'
import { ArrowLeft, Users } from 'lucide-react'
import { db } from '@/db'
import { user } from '@/db/schema'
import { requireAdmin } from '@/lib/auth-guard'
import { UsersDirectory, type AdminUserRecord } from '@/components/admin/users-directory'

export const metadata: Metadata = {
  title: 'All Users — Kaam Pay Admin',
  description: 'Filter and inspect complete profiles of all registered Kaam Pay Workspace users.',
}

async function AdminUsersContent() {
  await requireAdmin()

  const rows = await db.select().from(user).orderBy(desc(user.createdAt))

  const serializedUsers: AdminUserRecord[] = rows.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    emailVerified: u.emailVerified,
    phoneNumber: u.phoneNumber,
    workCategory: u.workCategory,
    shiftPreference: u.shiftPreference,
    dateOfBirth: u.dateOfBirth,
    experienceYears: u.experienceYears,
    bio: u.bio,
    addressLine1: u.addressLine1,
    addressLine2: u.addressLine2,
    city: u.city,
    state: u.state,
    postalCode: u.postalCode,
    emergencyContactName: u.emergencyContactName,
    emergencyContactPhone: u.emergencyContactPhone,
    upiId: u.upiId,
    profileCompleted: u.profileCompleted,
    createdAt: u.createdAt.toISOString(),
  }))

  return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-border bg-secondary p-6 sm:p-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary mb-2">
              <Users className="size-3.5" />
              Users Management
            </div>
            <h1 className="font-slab text-distressed text-3xl font-black tracking-tight text-foreground">
              All Registered Users
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Filter by role, work category, shift, state, or completion status, and click any user to view their complete profile.
            </p>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors shrink-0 w-fit"
          >
            <ArrowLeft className="size-4" />
            Back to Overview
          </Link>
        </section>

        <UsersDirectory users={serializedUsers} />
      </div>
  )
}

export default function AdminUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">Loading users directory...</p>
        </div>
      }
    >
      <AdminUsersContent />
    </Suspense>
  )
}
