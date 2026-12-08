import { createClient } from '@/lib/supabase/server'

/**
 * Server actions are public HTTP endpoints: anyone who finds an action id can
 * call it. Every admin action must call this first.
 */
export async function requireAdmin(): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || !process.env.ADMIN_EMAIL || user.email !== process.env.ADMIN_EMAIL) {
    throw new Error('Not authorized')
  }
}
