// GET /api/challenge → yerleşik "Ben robot değilim" kutusunun çözeceği tek kullanımlık soru.
import { send, handle, HttpError } from '../_lib/http.js'
import { humanCheckEnabled, issueChallenge } from '../_lib/human.js'

export const onRequest = handle(async ({ request, env }) => {
  if (request.method !== 'GET') throw new HttpError(405, 'Yalnızca GET.')
  if (!humanCheckEnabled(env)) throw new HttpError(404, 'Doğrulama etkin değil.')
  return send(200, { challenge: await issueChallenge(env) })
})
