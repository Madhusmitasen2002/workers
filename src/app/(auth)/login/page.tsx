import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Sign In — Kaam Pay Workspace',
  description:
    'Sign in to browse verified shifts, track your earnings, and manage your schedule on Kaam Pay Workspace.',
}

export default function SignInPage() {
  return (
    <AuthShell
      panelTitle={
        <>
          Welcome back to{' '}
          <span className="text-primary">Kaam Pay Workspace</span>
        </>
      }
      panelDescription="Sign in to browse verified shifts, track your earnings, and manage your schedule—all in one place."
      formTitle="Sign in"
      formSubtitle={
        <>
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="text-primary font-semibold hover:underline decoration-2 underline-offset-4"
          >
            Create a profile
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
