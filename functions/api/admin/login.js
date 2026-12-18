// POST /api/admin/login  { password }  → imzalı oturum çerezi
// api/admin/login.js'in Cloudflare Pages Functions portu.
import { send, readJson, handle, HttpError, clientIp } from '../../_lib/http.js'
import { verifyTurnstile } from '../../_lib/turnstile.js'
import { checkPassword, sessionCookie, guardLogin } from '../../_lib/auth.js'

export const onRequest = handle(async ({ request, env }) => {
  if (request.method !== 'POST') throw new HttpError(405, 'Yalnızca POST.')
  const guard = guardLogin(request)
  const { password, turnstile } = await readJson(request, 10_000)
  await verifyTurnstile(env, turnstile, clientIp(request))
  if (!(await checkPassword(password, env))) {
    guard.fail()
    await new Promise((r) => setTimeout(r, 600))
    throw new HttpError(401, 'Şifre hatalı.')
  }
  guard.ok()
  return send(200, { ok: true }, { 'Set-Cookie': await sessionCookie(env, request) })
})
