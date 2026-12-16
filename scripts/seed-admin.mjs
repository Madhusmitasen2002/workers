import 'dotenv/config'
import crypto from 'node:crypto'
import { Pool } from 'pg'
import { hashPassword } from 'better-auth/crypto'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@kaampayworkspace.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123456'
const ADMIN_NAME = process.env.ADMIN_NAME || 'Kaam Pay Admin'

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set in .env')
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 8000,
  })

  try {
    const existing = await pool.query(
      'SELECT id, email, role FROM "user" WHERE email = $1 LIMIT 1',
      [ADMIN_EMAIL]
    )

    if (existing.rows.length > 0) {
      const existingUser = existing.rows[0]
      if (existingUser.role !== 'admin') {
        await pool.query('UPDATE "user" SET role = $1 WHERE id = $2', ['admin', existingUser.id])
        console.log(`Updated existing user ${ADMIN_EMAIL} to role = 'admin'.`)
      } else {
        console.log(`Admin user ${ADMIN_EMAIL} already exists.`)
      }
      return
    }

    const userId = crypto.randomUUID()
    const accountId = crypto.randomUUID()
    const hashedPassword = await hashPassword(ADMIN_PASSWORD)

    await pool.query('BEGIN')
    await pool.query(
      `INSERT INTO "user" (
        id, name, email, email_verified, role, profile_completed
      ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [userId, ADMIN_NAME, ADMIN_EMAIL, true, 'admin', true]
    )

    await pool.query(
      `INSERT INTO "account" (
        id, account_id, provider_id, user_id, password
      ) VALUES ($1, $2, $3, $4, $5)`,
      [accountId, userId, 'credential', userId, hashedPassword]
    )
    await pool.query('COMMIT')

    console.log(`Created admin user: ${ADMIN_EMAIL}`)
  } catch (err) {
    await pool.query('ROLLBACK').catch(() => {})
    throw err
  } finally {
    await pool.end()
  }
}

main().catch((err) => {
  console.error('Failed to seed admin:', err.message)
  process.exit(1)
})
