// Runs once when the server starts (dev, `next start`, or a Vercel cold
// start) — before any request is handled. This is where we check that every
// required environment variable is actually set, so a misconfigured deploy
// fails immediately and clearly instead of breaking silently the first time
// a real customer tries to book.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { validateEnv } = await import('./lib/validate-env')
    validateEnv()
  }
}
