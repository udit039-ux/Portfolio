// Cloudflare Worker: receives the portfolio contact form and emails it to you via Resend.
//
// Secrets / vars (see wrangler.toml and README):
//   RESEND_API_KEY   (secret)  your Resend API key
//   TO_EMAIL         (var)     where messages are delivered, e.g. uditadhikari333@gmail.com
//   FROM_EMAIL       (var)     e.g. "Portfolio <onboarding@resend.dev>" until you verify a domain
//   ALLOWED_ORIGINS  (var)     comma-separated site origins allowed to call this Worker

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } })

const clean = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max)
const oneLine = (v, max) => clean(v, max).replace(/\n+/g, ' ')

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || ''
    const allowed = (env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const originOk = allowed.length === 0 || allowed.includes(origin)

    const cors = {
      'Access-Control-Allow-Origin': originOk ? origin || '*' : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    }

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors)
    if (!originOk) return json({ error: 'Forbidden' }, 403, cors)

    let data
    try {
      data = await request.json()
    } catch {
      return json({ error: 'Invalid JSON' }, 400, cors)
    }

    // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
    if (data.website) return json({ ok: true }, 200, cors)

    const name = oneLine(data.name, 100)
    const email = oneLine(data.email, 200)
    const message = clean(data.message, 4000)

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please fill in name, a valid email and a message.' }, 400, cors)
    }

    if (!env.RESEND_API_KEY || !env.TO_EMAIL || !env.FROM_EMAIL) {
      return json({ error: 'Server is not configured.' }, 500, cors)
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.TO_EMAIL],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    })

    if (!res.ok) return json({ error: 'Could not send message.' }, 502, cors)
    return json({ ok: true }, 200, cors)
  },
}
