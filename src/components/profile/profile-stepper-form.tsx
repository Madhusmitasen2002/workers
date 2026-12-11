'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, CheckCircle2, CreditCard, MapPin, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AuthInput } from '@/components/auth/auth-input'
import { AuthSelect } from '@/components/auth/auth-select'
import {
  EXPERIENCE_OPTIONS,
  SHIFT_PREFERENCES,
  WORK_CATEGORIES,
} from '@/lib/validators/auth'
import {
  profilePart1Schema,
  profilePart2Schema,
  profilePart3Schema,
  type ProfilePart1Input,
  type ProfilePart2Input,
  type ProfilePart3Input,
} from '@/lib/validators/profile'
import { cn } from '@/lib/utils'

export interface ProfileInitialData {
  name: string
  phoneNumber: string
  dateOfBirth: string
  workCategory: string
  shiftPreference: string
  experienceYears: string
  bio: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  postalCode: string
  emergencyContactName: string
  emergencyContactPhone: string
  upiId: string
  profileCompleted: boolean
}

const STEPS = [
  { id: 1, title: 'Personal & Work', icon: UserCheck },
  { id: 2, title: 'Address & Emergency', icon: MapPin },
  { id: 3, title: 'Payouts (UPI)', icon: CreditCard },
] as const

/** Three-part worker profile completion form using React Hook Form and Zod. */
export function ProfileStepperForm({ initial }: { initial: ProfileInitialData }) {
  const router = useRouter()
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const part1Done = Boolean(
    initial.name &&
      initial.phoneNumber &&
      initial.dateOfBirth &&
      initial.workCategory &&
      initial.shiftPreference &&
      initial.experienceYears
  )
  const part2Done = Boolean(
    initial.addressLine1 &&
      initial.city &&
      initial.state &&
      initial.postalCode &&
      initial.emergencyContactName &&
      initial.emergencyContactPhone
  )
  const part3Done = Boolean(initial.upiId)

  const [completedSteps, setCompletedSteps] = useState<Record<1 | 2 | 3, boolean>>({
    1: part1Done,
    2: part2Done,
    3: part3Done,
  })

  const form1 = useForm<ProfilePart1Input>({
    resolver: zodResolver(profilePart1Schema),
    defaultValues: {
      part: 1,
      name: initial.name,
      phoneNumber: initial.phoneNumber,
      dateOfBirth: initial.dateOfBirth,
      workCategory: initial.workCategory,
      shiftPreference: initial.shiftPreference,
      experienceYears: initial.experienceYears,
      bio: initial.bio,
    },
  })

  const form2 = useForm<ProfilePart2Input>({
    resolver: zodResolver(profilePart2Schema),
    defaultValues: {
      part: 2,
      addressLine1: initial.addressLine1,
      addressLine2: initial.addressLine2,
      city: initial.city,
      state: initial.state,
      postalCode: initial.postalCode,
      emergencyContactName: initial.emergencyContactName,
      emergencyContactPhone: initial.emergencyContactPhone,
    },
  })

  const form3 = useForm<ProfilePart3Input>({
    resolver: zodResolver(profilePart3Schema),
    defaultValues: {
      part: 3,
      upiId: initial.upiId,
    },
  })

  const savePart = async (
    payload: ProfilePart1Input | ProfilePart2Input | ProfilePart3Input,
    nextStep?: 2 | 3
  ) => {
    setErrorMessage(null)
    setStatusMessage(null)

    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setErrorMessage(data.error || 'Could not save this section. Please try again.')
      return
    }

    setCompletedSteps((prev) => ({ ...prev, [payload.part]: true }))
    router.refresh()

    if (nextStep) {
      setStatusMessage(`Part ${payload.part} saved! Continue with Part ${nextStep}.`)
      setActiveStep(nextStep)
    } else {
      setStatusMessage('All profile parts saved! Your profile is up to date.')
    }
  }

  const completedCount = Object.values(completedSteps).filter(Boolean).length

  return (
    <div className="space-y-6">
      {/* Stepper Header */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Profile Completion
            </p>
            <h2 className="font-slab text-xl font-black text-foreground">
              {completedCount} of 3 Parts Completed
            </h2>
          </div>
          <div className="h-2 w-full sm:w-48 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${Math.round((completedCount / 3) * 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {STEPS.map((step) => {
            const Icon = step.icon
            const isActive = activeStep === step.id
            const isDone = completedSteps[step.id]

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setStatusMessage(null)
                  setErrorMessage(null)
                  setActiveStep(step.id)
                }}
                className={cn(
                  'flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all',
                  isActive
                    ? 'border-primary bg-secondary shadow-xs'
                    : 'border-border bg-background hover:bg-muted/60'
                )}
              >
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg',
                    isDone
                      ? 'bg-[#4D7C4F]/15 text-[#4D7C4F]'
                      : isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {isDone ? <CheckCircle2 className="size-4" /> : <Icon className="size-4" />}
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Part {step.id}
                  </p>
                  <p className="text-sm font-bold text-foreground">{step.title}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Feedback Alerts */}
      {errorMessage && (
        <div className="p-3.5 rounded-lg bg-destructive/10 border-l-4 border-destructive text-destructive text-sm font-medium">
          {errorMessage}
        </div>
      )}
      {statusMessage && (
        <div className="p-3.5 rounded-lg bg-[#4D7C4F]/10 border-l-4 border-[#4D7C4F] text-[#355A37] text-sm font-medium">
          {statusMessage}
        </div>
      )}

      {/* Active Part Form */}
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        {activeStep === 1 && (
          <form
            onSubmit={form1.handleSubmit((data) => savePart(data, 2))}
            className="space-y-4"
            noValidate
          >
            <h3 className="font-slab text-2xl font-black text-foreground mb-1">
              Part 1: Personal &amp; Work Details
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Keep your work category, experience, and shift preferences accurate for shift matching.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AuthInput
                id="p1-name"
                label="Full Name"
                error={form1.formState.errors.name?.message}
                {...form1.register('name')}
              />
              <AuthInput
                id="p1-phone"
                label="Phone Number"
                placeholder="+91 98765 43210"
                error={form1.formState.errors.phoneNumber?.message}
                {...form1.register('phoneNumber')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AuthInput
                id="p1-dob"
                label="Date of Birth"
                type="date"
                error={form1.formState.errors.dateOfBirth?.message}
                {...form1.register('dateOfBirth')}
              />
              <AuthSelect
                id="p1-exp"
                label="Work Experience"
                options={EXPERIENCE_OPTIONS}
                error={form1.formState.errors.experienceYears?.message}
                {...form1.register('experienceYears')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AuthSelect
                id="p1-cat"
                label="Work Category"
                options={WORK_CATEGORIES}
                error={form1.formState.errors.workCategory?.message}
                {...form1.register('workCategory')}
              />
              <AuthSelect
                id="p1-shift"
                label="Preferred Shift"
                options={SHIFT_PREFERENCES}
                error={form1.formState.errors.shiftPreference?.message}
                {...form1.register('shiftPreference')}
              />
            </div>

            <div>
              <label htmlFor="p1-bio" className="block text-sm font-semibold text-foreground mb-1.5">
                Short Bio / Skills (Optional)
              </label>
              <textarea
                id="p1-bio"
                rows={3}
                placeholder="Mention tools you know, licenses, or past shift experience..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 text-sm outline-none transition-all focus:border-ring focus:ring-3 focus:ring-ring/20"
                {...form1.register('bio')}
              />
              {form1.formState.errors.bio?.message && (
                <p className="mt-1 text-xs text-destructive font-medium">
                  {form1.formState.errors.bio.message}
                </p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" size="lg" disabled={form1.formState.isSubmitting} className="h-11 px-6 font-semibold">
                {form1.formState.isSubmitting ? 'Saving...' : 'Save & Continue'}
                {!form1.formState.isSubmitting && <ArrowRight className="size-4" />}
              </Button>
            </div>
          </form>
        )}

        {activeStep === 2 && (
          <form
            onSubmit={form2.handleSubmit((data) => savePart(data, 3))}
            className="space-y-4"
            noValidate
          >
            <h3 className="font-slab text-2xl font-black text-foreground mb-1">
              Part 2: Address &amp; Emergency Contact
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Used to match nearby shifts and keep an emergency contact on file.
            </p>

            <AuthInput
              id="p2-addr1"
              label="Street / House Address"
              error={form2.formState.errors.addressLine1?.message}
              {...form2.register('addressLine1')}
            />
            <AuthInput
              id="p2-addr2"
              label="Landmark / Area (Optional)"
              error={form2.formState.errors.addressLine2?.message}
              {...form2.register('addressLine2')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <AuthInput
                id="p2-city"
                label="City"
                error={form2.formState.errors.city?.message}
                {...form2.register('city')}
              />
              <AuthInput
                id="p2-state"
                label="State"
                error={form2.formState.errors.state?.message}
                {...form2.register('state')}
              />
              <AuthInput
                id="p2-pin"
                label="PIN Code"
                error={form2.formState.errors.postalCode?.message}
                {...form2.register('postalCode')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
              <AuthInput
                id="p2-ec-name"
                label="Emergency Contact Name"
                placeholder="e.g. Sunita Sharma"
                error={form2.formState.errors.emergencyContactName?.message}
                {...form2.register('emergencyContactName')}
              />
              <AuthInput
                id="p2-ec-phone"
                label="Emergency Contact Phone"
                placeholder="+91 98111 22334"
                error={form2.formState.errors.emergencyContactPhone?.message}
                {...form2.register('emergencyContactPhone')}
              />
            </div>

            <div className="flex justify-between pt-2">
              <Button type="button" variant="outline" size="lg" onClick={() => setActiveStep(1)}>
                Back
              </Button>
              <Button type="submit" size="lg" disabled={form2.formState.isSubmitting} className="h-11 px-6 font-semibold">
                {form2.formState.isSubmitting ? 'Saving...' : 'Save & Continue'}
                {!form2.formState.isSubmitting && <ArrowRight className="size-4" />}
              </Button>
            </div>
          </form>
        )}

        {activeStep === 3 && (
          <form
            onSubmit={form3.handleSubmit((data) => savePart(data))}
            className="space-y-4"
            noValidate
          >
            <h3 className="font-slab text-2xl font-black text-foreground mb-1">
              Part 3: Instant UPI Payouts
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add your UPI ID so shift earnings settle directly to your bank account.
            </p>

            <AuthInput
              id="p3-upi"
              label="UPI ID"
              placeholder="e.g. rahul@okicici"
              error={form3.formState.errors.upiId?.message}
              {...form3.register('upiId')}
            />

            <div className="flex justify-between pt-2">
              <Button type="button" variant="outline" size="lg" onClick={() => setActiveStep(2)}>
                Back
              </Button>
              <Button type="submit" size="lg" disabled={form3.formState.isSubmitting} className="h-11 px-6 font-semibold">
                {form3.formState.isSubmitting ? 'Saving...' : 'Save Payout Details'}
                {!form3.formState.isSubmitting && <CheckCircle2 className="size-4" />}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
