export interface ProfileProgressUser {
  name?: string | null
  phoneNumber?: string | null
  dateOfBirth?: string | null
  workCategory?: string | null
  shiftPreference?: string | null
  experienceYears?: string | null
  addressLine1?: string | null
  city?: string | null
  state?: string | null
  postalCode?: string | null
  emergencyContactName?: string | null
  emergencyContactPhone?: string | null
  upiId?: string | null
}

export interface ProfileProgressResult {
  percentage: number
  completedParts: number
  part1Done: boolean
  part2Done: boolean
  part3Done: boolean
}

const TRACKED_FIELDS: (keyof ProfileProgressUser)[] = [
  'name',
  'phoneNumber',
  'dateOfBirth',
  'workCategory',
  'shiftPreference',
  'experienceYears',
  'addressLine1',
  'city',
  'state',
  'postalCode',
  'emergencyContactName',
  'emergencyContactPhone',
  'upiId',
]

/** Computes field-level percentage and 3-part completion status for a worker profile. */
export function getProfileProgress(user: ProfileProgressUser): ProfileProgressResult {
  const filledCount = TRACKED_FIELDS.filter((key) => Boolean(user[key]?.trim())).length
  const percentage = Math.round((filledCount / TRACKED_FIELDS.length) * 100)

  const part1Done = Boolean(
    user.name &&
      user.phoneNumber &&
      user.dateOfBirth &&
      user.workCategory &&
      user.shiftPreference &&
      user.experienceYears
  )
  const part2Done = Boolean(
    user.addressLine1 &&
      user.city &&
      user.state &&
      user.postalCode &&
      user.emergencyContactName &&
      user.emergencyContactPhone
  )
  const part3Done = Boolean(user.upiId)

  const completedParts = [part1Done, part2Done, part3Done].filter(Boolean).length

  return {
    percentage,
    completedParts,
    part1Done,
    part2Done,
    part3Done,
  }
}
