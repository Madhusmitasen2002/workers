'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { loginSchema, type LoginInput } from '@/lib/validators/auth'
import { AuthInput } from './auth-input'
import { GoogleAuthButton } from './google-auth-button'

/** Client-side sign-in form powered by React Hook Form, Zod, and Better Auth. */
export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const onSubmit = async (data: LoginInput) => {
    const { data: authData, error } = await authClient.signIn.email({
      email: data.email,
      password: data.password,
      rememberMe: data.rememberMe,
    })

    if (error) {
      setError('root', {
        message: error.message || 'Invalid email or password. Please try again.',
      })
      return
    }

    const role = (authData?.user as { role?: string } | undefined)?.role
    router.push(role === 'admin' ? '/admin' : '/dashboard')
    router.refresh()
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {errors.root?.message && (
          <div className="p-3 rounded-lg bg-destructive/10 border-l-4 border-destructive text-destructive text-sm font-medium">
            {errors.root.message}
          </div>
        )}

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
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          labelRight={
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-primary hover:underline underline-offset-4"
            >
              Forgot password?
            </Link>
          }
          passwordToggle={{
            visible: showPassword,
            onToggle: () => setShowPassword((prev) => !prev),
          }}
          {...register('password')}
        />

        <div className="pt-1">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              className="size-4 accent-primary border-input rounded focus:ring-ring cursor-pointer"
              {...register('rememberMe')}
            />
            <span className="text-sm text-muted-foreground">
              Remember me for 30 days
            </span>
          </label>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full h-11 text-sm font-semibold mt-2 shadow-sm"
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
          {!isSubmitting && <ArrowRight className="size-4" />}
        </Button>
      </form>

      <GoogleAuthButton />
    </>
  )
}
