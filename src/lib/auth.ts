import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { nextCookies } from 'better-auth/next-js'
import { db } from '@/db'
import * as schema from '@/db/schema'

const trustedOrigins = Array.from(
  new Set(
    [
      process.env.BETTER_AUTH_URL,
      ...(process.env.NODE_ENV !== 'production'
        ? [
            'http://localhost:3000',
            'http://localhost:3001',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:3001',
          ]
        : []),
    ].filter((origin): origin is string => Boolean(origin))
  )
)

export const auth = betterAuth({
  trustedOrigins,
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  user: {
    additionalFields: {
      phoneNumber: {
        type: 'string',
        required: false,
        input: true,
      },
      addressLine1: {
        type: 'string',
        required: false,
        input: true,
      },
      addressLine2: {
        type: 'string',
        required: false,
        input: true,
      },
      city: {
        type: 'string',
        required: false,
        input: true,
      },
      state: {
        type: 'string',
        required: false,
        input: true,
      },
      postalCode: {
        type: 'string',
        required: false,
        input: true,
      },
    },
  },
  plugins: [nextCookies()],
})

export type Session = typeof auth.$Infer.Session
export type AuthUser = typeof auth.$Infer.Session.user
