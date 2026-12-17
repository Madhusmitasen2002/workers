import React, { Suspense } from 'react'
import { requireAuth } from '@/lib/auth-guard'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'

async function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const session = await requireAuth()
  return <DashboardShell user={session.user}>{children}</DashboardShell>
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">
            Loading your dashboard...
          </p>
        </div>
      }
    >
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  )
}
