'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import {
  SHIFT_PREFERENCES,
  WORK_CATEGORIES,
  signupSchema,
  type SignUpInput,
} from '@/lib/validators/auth'
import { AuthInput } from './auth-input'
import { AuthSelect } from './auth-select'

/** Client-side registration form powered by React Hook Form, Zod, and Better Auth. */
export function SignUpForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      phoneNumber: '',
      workCategory: '',
      shiftPreference: '',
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

  const onSubmit = async (data: SignUpInput) => {
    const { error } = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      phoneNumber: data.phoneNumber,
      workCategory: data.workCategory,
      shiftPreference: data.shiftPreference,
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

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {errors.root?.message && (
        <div className="p-3 rounded-lg bg-destructive/10 border-l-4 border-destructive text-destructive text-sm font-medium">
          {errors.root.message}
        </div>
      )}

      <AuthInput
        id="name"
        label="Full Name"
        type="text"
        placeholder="e.g. Rahul Sharma"
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthInput
          id="email"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <AuthInput
          id="phoneNumber"
          label="Phone Number"
          type="text"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          error={errors.phoneNumber?.message}
          {...register('phoneNumber')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthSelect
          id="workCategory"
          label="Work Category"
          options={WORK_CATEGORIES}
          placeholder="Select category"
          error={errors.workCategory?.message}
          {...register('workCategory')}
        />

        <AuthSelect
          id="shiftPreference"
          label="Preferred Shift"
          options={SHIFT_PREFERENCES}
          placeholder="Select shift"
          error={errors.shiftPreference?.message}
          {...register('shiftPreference')}
        />
      </div>

      <AuthInput
        id="addressLine1"
        label="Street / House Address"
        type="text"
        placeholder="Flat 4B, Sector 18"
        autoComplete="address-line1"
        error={errors.addressLine1?.message}
        {...register('addressLine1')}
      />

      <AuthInput
        id="addressLine2"
        label="Landmark / Area (Optional)"
        type="text"
        placeholder="Near Metro Station"
        autoComplete="address-line2"
        error={errors.addressLine2?.message}
        {...register('addressLine2')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <AuthInput
          id="city"
          label="City"
          type="text"
          placeholder="Noida"
          autoComplete="address-level2"
          error={errors.city?.message}
          {...register('city')}
        />

        <AuthInput
          id="state"
          label="State"
          type="text"
          placeholder="UP"
          autoComplete="address-level1"
          error={errors.state?.message}
          {...register('state')}
        />

        <AuthInput
          id="postalCode"
          label="PIN Code"
          type="text"
          placeholder="201301"
          autoComplete="postal-code"
          error={errors.postalCode?.message}
          {...register('postalCode')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthInput
          id="password"
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          error={errors.password?.message}
          passwordToggle={{
            visible: showPassword,
            onToggle: () => setShowPassword((prev) => !prev),
          }}
          {...register('password')}
        />

        <AuthInput
          id="confirmPassword"
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Re-enter password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-primary border-input rounded focus:ring-ring cursor-pointer"
            {...register('agreedToTerms')}
          />
          <span className="text-sm text-muted-foreground leading-relaxed">
            I agree to the{' '}
            <Link href="/terms" className="text-primary font-semibold hover:underline underline-offset-4">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary font-semibold hover:underline underline-offset-4">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.agreedToTerms?.message && (
          <p className="mt-1 text-xs text-destructive font-medium">{errors.agreedToTerms.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full h-11 text-sm font-semibold mt-2 shadow-sm"
      >
        {isSubmitting ? 'Creating profile...' : 'Create Profile'}
        {!isSubmitting && <ArrowRight className="size-4" />}
      </Button>
    </form>
  )
}
