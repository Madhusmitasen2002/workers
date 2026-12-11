import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { requireAuth } from '@/lib/auth-guard'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { ProfileStepperForm } from '@/components/profile/profile-stepper-form'

export const metadata: Metadata = {
  title: 'Complete Profile — AiPay Workspace',
  description: 'Complete your worker profile in 3 quick parts to unlock instant UPI payouts.',
}

async function ProfileContent() {
  const session = await requireAuth()
  const { user } = session

  return (
    <DashboardShell user={user}>
      <ProfileStepperForm
        initial={{
          name: user.name ?? '',
          phoneNumber: user.phoneNumber ?? '',
          dateOfBirth: user.dateOfBirth ?? '',
          workCategory: user.workCategory ?? '',
          shiftPreference: user.shiftPreference ?? '',
          experienceYears: user.experienceYears ?? '',
          bio: user.bio ?? '',
          addressLine1: user.addressLine1 ?? '',
          addressLine2: user.addressLine2 ?? '',
          city: user.city ?? '',
          state: user.state ?? '',
          postalCode: user.postalCode ?? '',
          emergencyContactName: user.emergencyContactName ?? '',
          emergencyContactPhone: user.emergencyContactPhone ?? '',
          upiId: user.upiId ?? '',
          profileCompleted: Boolean(user.profileCompleted),
        }}
      />
    </DashboardShell>
  )
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">Loading profile...</p>
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  )
}
