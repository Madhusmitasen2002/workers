import React from 'react'
import { getProfileProgress, type ProfileProgressUser } from '@/lib/profile-progress'
import { DashboardSidebar } from './dashboard-sidebar'

interface DashboardShellUser extends ProfileProgressUser {
  name: string
  email: string
  role?: string | null
}

/** Shared workspace shell with the customized sidebar and round profile completion ring. */
export function DashboardShell({
  user,
  children,
}: {
  user: DashboardShellUser
  children: React.ReactNode
}) {
  const progress = getProfileProgress(user)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground font-sans">
      <DashboardSidebar
        user={{
          name: user.name,
          email: user.email,
          role: user.role || 'worker',
          workCategory: user.workCategory,
          profilePercentage: progress.percentage,
          completedParts: progress.completedParts,
        }}
      />

      <main className="flex-1 min-w-0">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  )
}
