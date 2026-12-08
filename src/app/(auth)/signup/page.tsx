import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { SignUpForm } from '@/components/auth/signup-form'

export const metadata: Metadata = {
  title: 'Create Profile — AiPay Workspace',
  description:
    'Join AiPay Workspace to earn extra income with flexible hospitality, warehouse, and delivery shifts.',
}

export default function SignUpPage() {
  return (
    <AuthShell
      panelTitle={
        <>
          Join <span className="text-primary">AiPay Workspace</span> to earn
          extra income
        </>
      }
      panelDescription="Turn your spare hours into reliable extra cash. Pick up verified hospitality, warehouse, and delivery shifts around your schedule."
      formTitle="Create your profile"
      formSubtitle={
        <>
          Sign up in under 3 minutes. Already have an account?{' '}
          <Link
            href="/login"
            className="text-primary font-semibold hover:underline decoration-2 underline-offset-4"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  )
}
