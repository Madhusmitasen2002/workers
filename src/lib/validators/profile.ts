import { z } from 'zod'

/** Part 1: Personal & Work details */
export const profilePart1Schema = z.object({
  part: z.literal(1),
  name: z.string().trim().min(2, 'Full name must be at least 2 characters'),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, 'Please enter a valid phone number'),
  dateOfBirth: z
    .string()
    .trim()
    .min(1, 'Date of birth is required'),
  workCategory: z
    .string()
    .trim()
    .min(1, 'Please select a work category'),
  shiftPreference: z
    .string()
    .trim()
    .min(1, 'Please select a shift preference'),
  experienceYears: z
    .string()
    .trim()
    .min(1, 'Please select your experience level'),
  bio: z
    .string()
    .trim()
    .max(300, 'Bio must be 300 characters or fewer')
    .optional(),
})

/** Part 2: Address & Emergency Contact */
export const profilePart2Schema = z.object({
  part: z.literal(2),
  addressLine1: z
    .string()
    .trim()
    .min(5, 'Please enter your house, flat, or street address'),
  addressLine2: z.string().trim().optional(),
  city: z.string().trim().min(2, 'City is required'),
  state: z.string().trim().min(2, 'State is required'),
  postalCode: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, 'Enter a valid 6-digit PIN code'),
  emergencyContactName: z
    .string()
    .trim()
    .min(2, 'Emergency contact name is required'),
  emergencyContactPhone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, 'Enter a valid emergency contact phone'),
})

/** Part 3: Payout / UPI details */
export const profilePart3Schema = z.object({
  part: z.literal(3),
  upiId: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/, 'Enter a valid UPI ID (e.g. name@upi)'),
})

export const profileUpdateSchema = z.discriminatedUnion('part', [
  profilePart1Schema,
  profilePart2Schema,
  profilePart3Schema,
])

export type ProfilePart1Input = z.infer<typeof profilePart1Schema>
export type ProfilePart2Input = z.infer<typeof profilePart2Schema>
export type ProfilePart3Input = z.infer<typeof profilePart3Schema>
export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>
