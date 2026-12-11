import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { desc } from 'drizzle-orm'
import { ShieldCheck } from 'lucide-react'
import { db } from '@/db'
import { user } from '@/db/schema'
import { requireAdmin } from '@/lib/auth-guard'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { UsersDirectory, type AdminUserRecord } from '@/components/admin/users-directory'

export const metadata: Metadata = {
  title: 'Admin Panel — AiPay Workspace',
  description: 'View and manage all signed-up AiPay Workspace users.',
}

async function AdminContent() {
  const session = await requireAdmin()

  const rows = await db
    .select()
    .from(user)
    .orderBy(desc(user.createdAt))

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
    <DashboardShell user={session.user}>
      <div className="space-y-6">
        <section className="rounded-2xl border border-border bg-secondary p-6 sm:p-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary mb-2">
              <ShieldCheck className="size-3.5" />
              Admin Profile • {session.user.name}
            </div>
            <h1 className="font-slab text-distressed text-3xl font-black tracking-tight text-foreground">
              Registered Users Directory
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Inspect all signed-up workers, their shift preferences, addresses, and profile completion status.
            </p>
          </div>
        </section>

        <UsersDirectory users={serializedUsers} />
      </div>
    </DashboardShell>
  )
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">Loading admin directory...</p>
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  )
}
