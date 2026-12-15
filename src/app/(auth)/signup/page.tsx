import type { Metadata } from 'next'
import { SignupShell } from '@/components/auth/signup-shell'
import { SignUpForm } from '@/components/auth/signup-form'

export const metadata: Metadata = {
  title: 'Create Profile — Kaam Pay Workspace',
  description:
    'Join Kaam Pay Workspace to find work and earn income with verified local opportunities.',
}

export default function SignUpPage() {
  return (
    <SignupShell>
      <SignUpForm />
    </SignupShell>
  )
}
