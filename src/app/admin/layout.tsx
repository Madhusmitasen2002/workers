import React, { Suspense } from 'react'
import { requireAdmin } from '@/lib/auth-guard'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'

async function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin()
  return <DashboardShell user={session.user}>{children}</DashboardShell>
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">
            Loading admin workspace...
          </p>
        </div>
      }
    >
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  )
}
