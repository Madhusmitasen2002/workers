'use client'

import React, { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Search,
  Shield,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AdminUserRecord {
  id: string
  name: string
  email: string
  role: string
  emailVerified: boolean
  phoneNumber: string | null
  workCategory: string | null
  shiftPreference: string | null
  dateOfBirth: string | null
  experienceYears: string | null
  bio: string | null
  addressLine1: string | null
  addressLine2: string | null
  city: string | null
  state: string | null
  postalCode: string | null
  emergencyContactName: string | null
  emergencyContactPhone: string | null
  upiId: string | null
  profileCompleted: boolean
  createdAt: string
}

/** Interactive admin directory to inspect all signed-up users and their full profile data. */
export function UsersDirectory({ users }: { users: AdminUserRecord[] }) {
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'all' | 'worker' | 'admin'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'incomplete'>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false
      if (statusFilter === 'completed' && !u.profileCompleted) return false
      if (statusFilter === 'incomplete' && u.profileCompleted) return false
      if (!q) return true

      return [u.name, u.email, u.phoneNumber, u.city, u.state, u.workCategory, u.upiId]
        .filter(Boolean)
        .some((val) => val!.toLowerCase().includes(q))
    })
  }, [users, query, roleFilter, statusFilter])

  const totalCount = users.length
  const completedCount = users.filter((u) => u.profileCompleted).length
  const adminCount = users.filter((u) => u.role === 'admin').length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Users</span>
            <Users className="size-4 text-primary" />
          </div>
          <p className="mt-2 font-slab text-3xl font-black text-foreground">{totalCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">All registered accounts</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Completed Profiles</span>
            <CheckCircle2 className="size-4 text-[#4D7C4F]" />
          </div>
          <p className="mt-2 font-slab text-3xl font-black text-foreground">{completedCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {totalCount - completedCount} pending completion
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Admins</span>
            <Shield className="size-4 text-primary" />
          </div>
          <p className="mt-2 font-slab text-3xl font-black text-foreground">{adminCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {totalCount - adminCount} worker accounts
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, phone, city, category..."
            className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-ring focus:ring-3 focus:ring-ring/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | 'worker' | 'admin')}
            className="px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Roles</option>
            <option value="worker">Workers</option>
            <option value="admin">Admins</option>
          </select>

          <select
            aria-label="Filter by profile status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'completed' | 'incomplete')}
            className="px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Profile Complete</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-secondary/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3.5">User</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Work &amp; Shift</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Profile</th>
                <th className="px-4 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                    No users match your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((u) => {
                  const isExpanded = expandedId === u.id
                  const fullAddress = [
                    u.addressLine1,
                    u.addressLine2,
                    u.city,
                    u.state,
                    u.postalCode,
                  ]
                    .filter(Boolean)
                    .join(', ')

                  return (
                    <React.Fragment key={u.id}>
                      <tr className="hover:bg-muted/40 transition-colors">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-foreground">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                          {u.phoneNumber && (
                            <p className="text-xs text-muted-foreground">{u.phoneNumber}</p>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide',
                              u.role === 'admin'
                                ? 'bg-primary/15 text-primary'
                                : 'bg-secondary text-foreground/80'
                            )}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-foreground capitalize">
                            {u.workCategory || '—'}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {u.shiftPreference ? `${u.shiftPreference} shift` : 'No shift set'}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground">
                          {[u.city, u.state].filter(Boolean).join(', ') || '—'}
                        </td>
                        <td className="px-4 py-3.5">
                          {u.profileCompleted ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4D7C4F]">
                              <CheckCircle2 className="size-3.5" />
                              Complete
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                              <Clock className="size-3.5" />
                              Incomplete
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : u.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            {isExpanded ? 'Hide' : 'View'}
                            {isExpanded ? (
                              <ChevronUp className="size-3.5" />
                            ) : (
                              <ChevronDown className="size-3.5" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-background/60">
                          <td colSpan={6} className="px-4 py-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                              <div>
                                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                  Full Address
                                </p>
                                <p className="mt-1 text-foreground">{fullAddress || 'Not provided'}</p>
                              </div>
                              <div>
                                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                  DOB &amp; Experience
                                </p>
                                <p className="mt-1 text-foreground">
                                  DOB: {u.dateOfBirth || '—'} • Exp: {u.experienceYears || '—'}
                                </p>
                              </div>
                              <div>
                                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                  UPI ID
                                </p>
                                <p className="mt-1 text-foreground">{u.upiId || 'Not added'}</p>
                              </div>
                              <div>
                                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                  Emergency Contact
                                </p>
                                <p className="mt-1 text-foreground">
                                  {u.emergencyContactName
                                    ? `${u.emergencyContactName} (${u.emergencyContactPhone || '—'})`
                                    : 'Not provided'}
                                </p>
                              </div>
                              <div>
                                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                  Joined
                                </p>
                                <p className="mt-1 text-foreground">
                                  {new Date(u.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                              {u.bio && (
                                <div className="sm:col-span-2 lg:col-span-3">
                                  <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                                    Bio / Skills
                                  </p>
                                  <p className="mt-1 text-foreground">{u.bio}</p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
