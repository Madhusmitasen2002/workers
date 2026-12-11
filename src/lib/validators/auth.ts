import { z } from 'zod'

export const WORK_CATEGORIES = [
  { value: 'warehouse', label: 'Warehouse & Logistics' },
  { value: 'delivery', label: 'Delivery & Last-Mile' },
  { value: 'hospitality', label: 'Hospitality & Kitchen' },
  { value: 'technician', label: 'Technician & Maintenance' },
  { value: 'cleaning', label: 'Cleaning & Facility Care' },
  { value: 'helper', label: 'General Helper & Retail' },
] as const

export const SHIFT_PREFERENCES = [
  { value: 'morning', label: 'Morning (6 AM – 2 PM)' },
  { value: 'afternoon', label: 'Afternoon (12 PM – 8 PM)' },
  { value: 'evening', label: 'Evening (4 PM – 11 PM)' },
  { value: 'night', label: 'Night Shift' },
  { value: 'flexible', label: 'Flexible / Any Shift' },
] as const

export const EXPERIENCE_OPTIONS = [
  { value: '0-1', label: 'Less than 1 year' },
  { value: '1-3', label: '1 – 3 years' },
  { value: '3-5', label: '3 – 5 years' },
  { value: '5+', label: '5+ years' },
] as const

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
})

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Full name must be at least 2 characters'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    phoneNumber: z
      .string()
      .trim()
      .regex(/^[+]?[0-9\s-]{10,15}$/, 'Please enter a valid phone number'),
    workCategory: z
      .string()
      .trim()
      .min(1, 'Please select your primary work category'),
    shiftPreference: z
      .string()
      .trim()
      .min(1, 'Please select your preferred shift'),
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
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    agreedToTerms: z.boolean().refine((val) => val === true, {
      message: 'You must agree to the terms',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type LoginInput = z.infer<typeof loginSchema>
export type SignUpInput = z.infer<typeof signupSchema>
