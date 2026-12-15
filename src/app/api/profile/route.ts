import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/db'
import { user } from '@/db/schema'
import { auth } from '@/lib/auth'
import { requireApiSession } from '@/lib/auth-guard'
import { profileUpdateSchema } from '@/lib/validators/profile'

function isProfileComplete(record: typeof user.$inferSelect): boolean {
  return Boolean(
    record.name &&
      record.phoneNumber &&
      record.dateOfBirth &&
      record.workCategory &&
      record.shiftPreference &&
      record.experienceYears &&
      record.addressLine1 &&
      record.city &&
      record.state &&
      record.postalCode &&
      record.emergencyContactName &&
      record.emergencyContactPhone &&
      record.upiId
  )
}

export async function PATCH(request: Request) {
  const { session, error } = await requireApiSession()
  if (error) return error

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const parsed = profileUpdateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const data = parsed.data
  const updateFields: Partial<typeof user.$inferInsert> = {}

  if (data.part === 1) {
    updateFields.name = data.name
    updateFields.phoneNumber = data.phoneNumber
    updateFields.dateOfBirth = data.dateOfBirth
    updateFields.workCategory = data.workCategory
    updateFields.shiftPreference = data.shiftPreference
    updateFields.experienceYears = data.experienceYears
    updateFields.bio = data.bio || ''
  } else if (data.part === 2) {
    updateFields.addressLine1 = data.addressLine1
    updateFields.addressLine2 = data.addressLine2 || ''
    updateFields.city = data.city
    updateFields.state = data.state
    updateFields.postalCode = data.postalCode
    updateFields.emergencyContactName = data.emergencyContactName
    updateFields.emergencyContactPhone = data.emergencyContactPhone
  } else if (data.part === 3) {
    updateFields.upiId = data.upiId
  }

  const [updated] = await db
    .update(user)
    .set(updateFields)
    .where(eq(user.id, session.user.id))
    .returning()

  if (!updated) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  const completed = isProfileComplete(updated)
  let responseUser = updated
  if (updated.profileCompleted !== completed) {
    const [finalUser] = await db
      .update(user)
      .set({ profileCompleted: completed })
      .where(eq(user.id, session.user.id))
      .returning()
    responseUser = finalUser
  }

  // Refresh Better Auth's cookie cache so updated profile fields are reflected immediately.
  await auth.api.getSession({
    headers: request.headers,
    query: { disableCookieCache: true },
  })

  return NextResponse.json({ user: responseUser })
}
