import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'
import { auth, type Session } from '@/lib/auth'

/** Returns the current Better Auth session on the server, or null if unauthenticated. */
export async function getServerSession(): Promise<Session | null> {
  return auth.api.getSession({
    headers: await headers(),
  })
}

/** Requires an authenticated session in Server Components; redirects to /login otherwise. */
export async function requireAuth(): Promise<Session> {
  const session = await getServerSession()
  if (!session) {
    redirect('/login')
  }
  return session
}

/** Requires an authenticated admin session in Server Components; redirects non-admins to /dashboard. */
export async function requireAdmin(): Promise<Session> {
  const session = await requireAuth()
  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }
  return session
}

type ApiAuthResult =
  | { session: Session; error: null }
  | { session: null; error: NextResponse }

/** Requires an authenticated session in API route handlers. */
export async function requireApiSession(): Promise<ApiAuthResult> {
  const session = await getServerSession()
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }
  return { session, error: null }
}

/** Requires an authenticated admin session in API route handlers (401/403). */
export async function requireApiAdmin(): Promise<ApiAuthResult> {
  const result = await requireApiSession()
  if (result.error) return result

  if (result.session.user.role !== 'admin') {
    return {
      session: null,
      error: NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      ),
    }
  }

  return result
}
