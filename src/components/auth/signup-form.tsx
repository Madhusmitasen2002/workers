'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import {
  EXPERIENCE_OPTIONS,
  SHIFT_PREFERENCES,
  WORK_CATEGORIES,
  signupSchema,
  type SignUpInput,
} from '@/lib/validators/auth'
import { StateCombobox } from './state-combobox'
import { cn } from '@/lib/utils'

const STEPPER_ITEMS = [
  { id: 1, label: 'Your Details' },
  { id: 2, label: 'Account Setup' },
  { id: 3, label: 'Complete' },
] as const

const INPUT_BASE =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all'

/** Clean 3-step registration card styled with the DBC.AI theme. */
export function SignUpForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      phoneNumber: '',
      workCategory: 'construction',
      shiftPreference: 'day',
      experienceYears: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      password: '',
      confirmPassword: '',
      agreedToTerms: false,
    },
  })

  const selectedCategory = watch('workCategory')
  const selectedShift = watch('shiftPreference')
  const selectedState = watch('state')

  const handleNextStep = async () => {
    const valid = await trigger([
      'name',
      'phoneNumber',
      'workCategory',
      'shiftPreference',
      'city',
      'state',
      'agreedToTerms',
    ])
    if (valid) {
      setStep(2)
    }
  }

  const onSubmit = async (data: SignUpInput) => {
    const { error } = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      phoneNumber: data.phoneNumber,
      workCategory: data.workCategory,
      shiftPreference: data.shiftPreference,
      experienceYears: data.experienceYears || '',
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2 || '',
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
    })

    if (error) {
      setError('root', {
        message: error.message || 'Could not create your profile. Please try again.',
      })
      return
    }

    setStep(3)
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-md">
      <div className="h-1 w-full bg-dbc-gradient" />

      <div className="p-6 sm:p-8">
        {/* Progress Stepper */}
        <div className="mb-7 flex items-center justify-between px-2 sm:px-6">
          {STEPPER_ITEMS.map((item, idx) => {
            const isActive = step === item.id
            const isCompleted = step > item.id

            return (
              <React.Fragment key={item.id}>
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      'flex size-7 items-center justify-center rounded-full text-xs font-bold transition-colors',
                      isActive || isCompleted
                        ? 'bg-dbc-gradient text-white'
                        : 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {isCompleted ? <Check className="size-3.5 stroke-[3]" /> : item.id}
                  </span>
                  <span
                    className={cn(
                      'text-[11px] font-semibold sm:text-xs',
                      isActive || isCompleted ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </span>
                </div>
                {idx < STEPPER_ITEMS.length - 1 && (
                  <div
                    className={cn(
                      'h-[2px] flex-1 mx-2 -mt-5 transition-colors',
                      step > item.id ? 'bg-dbc-gradient' : 'bg-border'
                    )}
                  />
                )}
              </React.Fragment>
            )
          })}
        </div>

        {step < 3 && (
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
              {step === 1 ? 'Create your profile' : 'Address & Account Setup'}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {step === 1
                ? 'Fill in your basic details to get started.'
                : 'Add your address and password to secure your DBC.AI account.'}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {errors.root?.message && (
            <div className="mb-4 rounded-xl border-l-4 border-destructive bg-destructive/10 p-3 text-xs font-medium text-destructive">
              {errors.root.message}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-bold text-foreground">
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    autoComplete="name"
                    className={cn(
                      INPUT_BASE,
                      errors.name
                        ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                        : 'border-input focus:border-primary focus:ring-3 focus:ring-ring/20'
                    )}
                    {...register('name')}
                  />
                  {errors.name?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="mb-1.5 block text-xs font-bold text-foreground">
                    Phone Number <span className="text-primary">*</span>
                  </label>
                  <input
                    id="phoneNumber"
                    type="text"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    className={cn(
                      INPUT_BASE,
                      errors.phoneNumber
                        ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                        : 'border-input focus:border-primary focus:ring-3 focus:ring-ring/20'
                    )}
                    {...register('phoneNumber')}
                  />
                  {errors.phoneNumber?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Clean Text Work Category Grid */}
              <div>
                <p className="mb-2 text-xs font-bold text-foreground">
                  Work Category <span className="text-primary">*</span>
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {WORK_CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat.value
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() =>
                          setValue('workCategory', cat.value, { shouldValidate: true })
                        }
                        className={cn(
                          'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all',
                          isSelected
                            ? 'border-primary bg-secondary text-foreground ring-1 ring-ring/25'
                            : 'border-border bg-white text-muted-foreground hover:border-input hover:text-foreground'
                        )}
                      >
                        <span className="truncate">{cat.label}</span>
                        {isSelected && <Check className="size-3.5 shrink-0 text-primary" />}
                      </button>
                    )
                  })}
                </div>
                {errors.workCategory?.message && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.workCategory.message}
                  </p>
                )}
              </div>

              {/* Clean Shift Preference Selector */}
              <div>
                <p className="mb-2 text-xs font-bold text-foreground">Preferred Shift</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {SHIFT_PREFERENCES.map((shift) => {
                    const isSelected = selectedShift === shift.value
                    return (
                      <button
                        key={shift.value}
                        type="button"
                        onClick={() =>
                          setValue('shiftPreference', shift.value, { shouldValidate: true })
                        }
                        className={cn(
                          'rounded-xl border px-3.5 py-2.5 text-left transition-all',
                          isSelected
                            ? 'border-primary bg-secondary ring-1 ring-ring/25'
                            : 'border-border bg-white hover:border-input'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-foreground">{shift.label}</p>
                          {isSelected && <Check className="size-3.5 text-primary" />}
                        </div>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{shift.hours}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* City, State, Experience */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="city" className="mb-1.5 block text-xs font-bold text-foreground">
                    City <span className="text-primary">*</span>
                  </label>
                  <input
                    id="city"
                    type="text"
                    placeholder="Enter city"
                    autoComplete="address-level2"
                    className={cn(
                      'w-full rounded-xl border bg-white px-3 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all',
                      errors.city
                        ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                        : 'border-input focus:border-primary'
                    )}
                    {...register('city')}
                  />
                  {errors.city?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">{errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="state" className="mb-1.5 block text-xs font-bold text-foreground">
                    State <span className="text-primary">*</span>
                  </label>
                  <StateCombobox
                    id="state"
                    value={selectedState}
                    onChange={(val) => setValue('state', val, { shouldValidate: true })}
                    error={errors.state?.message}
                  />
                  {errors.state?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">{errors.state.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="experienceYears" className="mb-1.5 block text-xs font-bold text-foreground">
                    Experience <span className="font-normal text-muted-foreground">(Optional)</span>
                  </label>
                  <select
                    id="experienceYears"
                    className="w-full rounded-xl border border-input bg-white px-3 py-2.5 text-xs sm:text-sm text-foreground outline-none transition-all focus:border-primary"
                    {...register('experienceYears')}
                  >
                    <option value="">Select experience</option>
                    {EXPERIENCE_OPTIONS.map((exp) => (
                      <option key={exp.value} value={exp.value}>
                        {exp.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Terms */}
              <div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary rounded border-input cursor-pointer"
                    {...register('agreedToTerms')}
                  />
                  <span className="text-xs text-muted-foreground">
                    I agree to the{' '}
                    <Link href="/terms" className="font-semibold text-primary underline underline-offset-2">
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="font-semibold text-primary underline underline-offset-2">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.agreedToTerms?.message && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.agreedToTerms.message}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleNextStep}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-dbc-gradient text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
              >
                Continue to Next Step
                <ArrowRight className="size-4" />
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-foreground">
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={cn(
                    INPUT_BASE,
                    errors.email
                      ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                      : 'border-input focus:border-primary'
                  )}
                  {...register('email')}
                />
                {errors.email?.message && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="addressLine1" className="mb-1.5 block text-xs font-bold text-foreground">
                  Street / House Address <span className="text-primary">*</span>
                </label>
                <input
                  id="addressLine1"
                  type="text"
                  placeholder="Flat 4B, Sector 18"
                  autoComplete="address-line1"
                  className={cn(
                    INPUT_BASE,
                    errors.addressLine1
                      ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                      : 'border-input focus:border-primary'
                  )}
                  {...register('addressLine1')}
                />
                {errors.addressLine1?.message && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.addressLine1.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="addressLine2" className="mb-1.5 block text-xs font-bold text-foreground">
                    Landmark / Area <span className="font-normal text-muted-foreground">(Optional)</span>
                  </label>
                  <input
                    id="addressLine2"
                    type="text"
                    placeholder="Near Metro Station"
                    autoComplete="address-line2"
                    className={cn(INPUT_BASE, 'border-input focus:border-primary')}
                    {...register('addressLine2')}
                  />
                </div>

                <div>
                  <label htmlFor="postalCode" className="mb-1.5 block text-xs font-bold text-foreground">
                    PIN Code <span className="text-primary">*</span>
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    placeholder="201301"
                    autoComplete="postal-code"
                    className={cn(
                      INPUT_BASE,
                      errors.postalCode
                        ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                        : 'border-input focus:border-primary'
                    )}
                    {...register('postalCode')}
                  />
                  {errors.postalCode?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.postalCode.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-xs font-bold text-foreground">
                    Password <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
                      className={cn(
                        INPUT_BASE,
                        'pr-10',
                        errors.password
                          ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                          : 'border-input focus:border-primary'
                      )}
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                  {errors.password?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-bold text-foreground">
                    Confirm Password <span className="text-primary">*</span>
                  </label>
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    className={cn(
                      INPUT_BASE,
                      errors.confirmPassword
                        ? 'border-destructive focus:ring-3 focus:ring-destructive/20'
                        : 'border-input focus:border-primary'
                    )}
                    {...register('confirmPassword')}
                  />
                  {errors.confirmPassword?.message && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-input bg-white px-5 text-sm font-semibold text-foreground transition-colors hover:bg-card"
                >
                  <ArrowLeft className="size-4" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-dbc-gradient text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60"
                >
                  {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
                  {!isSubmitting && <ArrowRight className="size-4" />}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="py-6 text-center space-y-5">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="size-8" />
              </div>

              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                  Welcome, {getValues('name')}!
                </h2>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Your DBC.AI account is ready. Head to your dashboard or finish adding your UPI ID and emergency contact.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-dbc-gradient px-6 text-sm font-bold text-white shadow-sm hover:opacity-95"
                >
                  Go to Dashboard
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-input bg-white px-6 text-sm font-semibold text-foreground hover:bg-card"
                >
                  Complete Full Profile
                </Link>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
