'use client'

import React, { useEffect, useMemo, useState } from 'react'
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  Filter,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Shield,
  User as UserIcon,
  X,
} from 'lucide-react'
import { SHIFT_PREFERENCES, WORK_CATEGORIES } from '@/lib/validators/auth'
import { getProfileProgress } from '@/lib/profile-progress'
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'KP'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function getCategoryLabel(value: string | null): string {
  if (!value) return '—'
  return WORK_CATEGORIES.find((c) => c.value === value)?.label ?? value
}

function getShiftLabel(value: string | null): string {
  if (!value) return '—'
  const found = SHIFT_PREFERENCES.find((s) => s.value === value)
  return found ? `${found.label} ${found.hours}` : value
}

/** Interactive admin users directory with multi-field filtering and a full-profile slide-over drawer. */
export function UsersDirectory({ users }: { users: AdminUserRecord[] }) {
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'all' | 'worker' | 'admin'>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [shiftFilter, setShiftFilter] = useState('all')
  const [stateFilter, setStateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'incomplete'>('all')
  const [selectedUser, setSelectedUser] = useState<AdminUserRecord | null>(null)

  const availableStates = useMemo(() => {
    const set = new Set<string>()
    users.forEach((u) => {
      if (u.state?.trim()) set.add(u.state.trim())
    })
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [users])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false
      if (categoryFilter !== 'all' && u.workCategory !== categoryFilter) return false
      if (shiftFilter !== 'all' && u.shiftPreference !== shiftFilter) return false
      if (stateFilter !== 'all' && u.state !== stateFilter) return false
      if (statusFilter === 'completed' && !u.profileCompleted) return false
      if (statusFilter === 'incomplete' && u.profileCompleted) return false
      if (!q) return true

      return [u.name, u.email, u.phoneNumber, u.city, u.state, u.workCategory, u.upiId]
        .filter(Boolean)
        .some((val) => val!.toLowerCase().includes(q))
    })
  }, [users, query, roleFilter, categoryFilter, shiftFilter, stateFilter, statusFilter])

  const hasActiveFilters =
    query.trim() !== '' ||
    roleFilter !== 'all' ||
    categoryFilter !== 'all' ||
    shiftFilter !== 'all' ||
    stateFilter !== 'all' ||
    statusFilter !== 'all'

  const resetFilters = () => {
    setQuery('')
    setRoleFilter('all')
    setCategoryFilter('all')
    setShiftFilter('all')
    setStateFilter('all')
    setStatusFilter('all')
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedUser(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="space-y-5">
      {/* Search & Multi-Filter Bar */}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, phone, city, UPI..."
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-ring focus:ring-3 focus:ring-ring/20"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Filter className="size-3.5 text-primary" />
              Showing <strong className="text-foreground">{filtered.length}</strong> of{' '}
              <strong className="text-foreground">{users.length}</strong> users
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <RotateCcw className="size-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | 'worker' | 'admin')}
            className="px-3 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Roles</option>
            <option value="worker">Workers</option>
            <option value="admin">Admins</option>
          </select>

          <select
            aria-label="Filter by work category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Categories</option>
            {WORK_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by preferred shift"
            value={shiftFilter}
            onChange={(e) => setShiftFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Shifts</option>
            {SHIFT_PREFERENCES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by state"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All States</option>
            {availableStates.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by profile status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'completed' | 'incomplete')}
            className="col-span-2 sm:col-span-1 px-3 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm text-foreground outline-none focus:border-ring"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Profile Complete</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-secondary/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3.5">User</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Category &amp; Shift</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Profile</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    No users match your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((u) => {
                  const progress = getProfileProgress(u)
                  return (
                    <tr
                      key={u.id}
                      onClick={() => setSelectedUser(u)}
                      className="cursor-pointer hover:bg-muted/40 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-slab text-sm font-black text-foreground">
                            {getInitials(u.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-foreground truncate">{u.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                            {u.phoneNumber && (
                              <p className="text-xs text-muted-foreground">{u.phoneNumber}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide',
                            u.role === 'admin'
                              ? 'bg-primary/15 text-primary'
                              : 'bg-secondary text-foreground/80'
                          )}
                        >
                          {u.role === 'admin' && <Shield className="size-3" />}
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-foreground">
                          {getCategoryLabel(u.workCategory)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {getShiftLabel(u.shiftPreference)}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        {[u.city, u.state].filter(Boolean).join(', ') || '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        {u.profileCompleted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#4D7C4F]/15 px-2.5 py-0.5 text-xs font-semibold text-[#4D7C4F]">
                            <CheckCircle2 className="size-3.5" />
                            100%
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-primary">
                            <Clock className="size-3.5" />
                            {progress.percentage}%
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedUser(u)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          <Eye className="size-3.5" />
                          View Profile
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Complete User Profile Slide-Over Drawer */}
      {selectedUser && (
        <UserProfileDrawer
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  )
}

function UserProfileDrawer({
  user,
  onClose,
}: {
  user: AdminUserRecord
  onClose: () => void
}) {
  const progress = getProfileProgress(user)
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
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/35 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${user.name} complete profile`}
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border bg-background shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border bg-secondary/70 p-6">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-slab text-lg font-black">
              {getInitials(user.name)}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate font-slab text-2xl font-black text-foreground">
                  {user.name}
                </h2>
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                  {user.role}
                </span>
              </div>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile drawer"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Profile Completion
              </p>
              <p className="mt-0.5 text-sm font-bold text-foreground">
                {user.profileCompleted
                  ? 'Verified & Complete (100%)'
                  : `${progress.percentage}% Complete (${progress.completedParts}/3 parts)`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Joined
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground inline-flex items-center gap-1">
                <Calendar className="size-3.5 text-primary" />
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Personal & Work */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Personal &amp; Work Information
            </h3>
            <div className="rounded-xl border border-border bg-card p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Phone</p>
                  <p className="font-semibold text-foreground">{user.phoneNumber || '—'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Email</p>
                  <p className="font-semibold text-foreground break-all">{user.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Work Category</p>
                  <p className="font-semibold text-foreground">{getCategoryLabel(user.workCategory)}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Preferred Shift</p>
                  <p className="font-semibold text-foreground">{getShiftLabel(user.shiftPreference)}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <UserIcon className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Date of Birth</p>
                  <p className="font-semibold text-foreground">{user.dateOfBirth || '—'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Experience</p>
                  <p className="font-semibold text-foreground">{user.experienceYears || '—'}</p>
                </div>
              </div>
              {user.bio && (
                <div className="sm:col-span-2 pt-2 border-t border-border">
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Bio / Skills</p>
                  <p className="mt-1 text-sm text-foreground leading-relaxed">{user.bio}</p>
                </div>
              )}
            </div>
          </div>

          {/* Address & Emergency Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Address &amp; Emergency Contact
            </h3>
            <div className="rounded-xl border border-border bg-card p-4 space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Full Address</p>
                  <p className="font-semibold text-foreground">{fullAddress || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-border">
                <Phone className="size-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-muted-foreground">Emergency Contact</p>
                  <p className="font-semibold text-foreground">
                    {user.emergencyContactName
                      ? `${user.emergencyContactName} • ${user.emergencyContactPhone || 'No phone'}`
                      : 'Not provided'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payouts */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Payout Details
            </h3>
            <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-2.5 text-sm">
              <CreditCard className="size-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-muted-foreground">UPI ID</p>
                <p className="font-semibold text-foreground">{user.upiId || 'Not added yet'}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
