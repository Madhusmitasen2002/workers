'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Briefcase,
  ChevronRight,
  Home,
  IndianRupee,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { SignOutButton } from '@/components/auth/sign-out-button'
import { ProfileRing } from './profile-ring'

export interface SidebarUser {
  name: string
  email: string
  role: string
  workCategory?: string | null
  profilePercentage: number
  completedParts: number
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'AW'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/** Customized workspace sidebar with profile card, round completion status bar, and role-aware navigation. */
export function DashboardSidebar({ user }: { user: SidebarUser }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const initials = getInitials(user.name)
  const isComplete = user.profilePercentage === 100

  const navLinks = [
    {
      label: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    {
      label: 'Profile Setup',
      href: '/dashboard/profile',
      icon: UserCog,
      active: pathname.startsWith('/dashboard/profile'),
      badge: `${user.completedParts}/3`,
    },
    ...(user.role === 'admin'
      ? [
          {
            label: 'Admin Directory',
            href: '/admin',
            icon: ShieldCheck,
            active: pathname.startsWith('/admin'),
          },
        ]
      : []),
    {
      label: 'Browse Shifts',
      href: '/#opportunities',
      icon: Briefcase,
      active: false,
    },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-sidebar text-sidebar-foreground">
      <div className="space-y-6 p-5">
        {/* Brand */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <IndianRupee className="size-4 stroke-[2.5]" />
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-slab text-distressed text-2xl font-black tracking-tight text-primary">
                AiPay
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Workspace
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="inline-flex size-8 items-center justify-center rounded-lg border border-sidebar-border text-foreground hover:bg-sidebar-accent lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Profile Card with Round Completion Status Bar */}
        <div className="rounded-2xl border border-sidebar-border bg-background p-4 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <ProfileRing percentage={user.profilePercentage} initials={initials} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-sm font-bold text-foreground">
                  {user.name}
                </p>
              </div>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
              <span className="mt-1.5 inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                {user.role}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-muted-foreground">
                Profile Status
              </span>
              <span
                className={cn(
                  'font-bold',
                  isComplete ? 'text-[#4D7C4F]' : 'text-primary'
                )}
              >
                {isComplete ? 'Verified & Complete' : `${user.profilePercentage}% Complete`}
              </span>
            </div>

            <Link
              href="/dashboard/profile"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>{isComplete ? 'Customize Profile' : 'Complete 3-Part Profile'}</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Workspace Navigation" className="space-y-1.5">
          <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2">
            Menu
          </p>
          {navLinks.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all',
                  item.active
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-4 shrink-0" />
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-[11px] font-bold',
                      item.active
                        ? 'bg-white/20 text-white'
                        : 'bg-secondary text-foreground'
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="border-t border-sidebar-border p-4 space-y-2.5">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          <Home className="size-4" />
          Back to Home Page
        </Link>
        <div className="px-1">
          <SignOutButton />
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <IndianRupee className="size-4 stroke-[2.5]" />
          </span>
          <span className="font-slab text-distressed text-xl font-black text-primary">
            AiPay
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-primary">
            {user.profilePercentage}%
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open sidebar"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/30 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-sidebar-border bg-sidebar shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0 border-r border-sidebar-border bg-sidebar">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  )
}
