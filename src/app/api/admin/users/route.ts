import { desc } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/db'
import { user } from '@/db/schema'
import { requireApiAdmin } from '@/lib/auth-guard'

export async function GET() {
  const { error } = await requireApiAdmin()
  if (error) return error

  const users = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      emailVerified: user.emailVerified,
      phoneNumber: user.phoneNumber,
      workCategory: user.workCategory,
      shiftPreference: user.shiftPreference,
      dateOfBirth: user.dateOfBirth,
      experienceYears: user.experienceYears,
      bio: user.bio,
      addressLine1: user.addressLine1,
      addressLine2: user.addressLine2,
      city: user.city,
      state: user.state,
      postalCode: user.postalCode,
      emergencyContactName: user.emergencyContactName,
      emergencyContactPhone: user.emergencyContactPhone,
      upiId: user.upiId,
      profileCompleted: user.profileCompleted,
      createdAt: user.createdAt,
    })
    .from(user)
    .orderBy(desc(user.createdAt))

  return NextResponse.json({ users })
}
