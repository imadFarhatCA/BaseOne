// Cloudflare Pages Function: enquiry form + course enquiry -> email via Resend.
// Env: RESEND_API_KEY, MAIL_FROM (e.g. "Base One <noreply@baseone.it>"), LEADS_TO (comma separated, default info@baseone.it)
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }
  if (b.website) return json({ ok: true }); // honeypot

  const email = clip(b.email, 200);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'invalid_email' }, 400);

  const f = {
    Type: b.course ? 'Course enquiry' : 'Trip / general enquiry',
    Course: clip(b.course, 200),
    Name: clip(`${b.firstname ?? ''} ${b.lastname ?? ''}`, 200),
    Email: email,
    Phone: clip(b.phone, 60),
    Interest: clip(b.interest, 80),
    'Preferred dates': clip(b.dates, 200),
    Message: clip(b.message, 4000)
  };
  if (!f.Course && !f.Message) return json({ ok: false, error: 'empty' }, 400);

  if (!env.RESEND_API_KEY) {
    // Temporary keyless delivery via FormSubmit (first ever submission sends an activation email to the recipient).
    const to = (env.LEADS_TO || 'info@baseone.it').split(',')[0].trim();
    const fs = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json', origin: 'https://www.baseone.it', referer: 'https://www.baseone.it/plan' },
      body: JSON.stringify({ ...f, _subject: `${f.Type}${f.Course ? ': ' + f.Course : ''}${f.Name ? ' - ' + f.Name : ''}`, _replyto: email, _template: 'table', _captcha: 'false' })
    });
    const r = await fs.json().catch(() => ({}));
    if (!fs.ok || String(r.success) !== 'true') return json({ ok: false, error: 'send_failed' }, 502);
    return json({ ok: true });
  }

  const rows = Object.entries(f).filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'Base One Website <onboarding@resend.dev>',
      to: (env.LEADS_TO || 'info@baseone.it').split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `${f.Type}${f.Course ? ': ' + f.Course : ''}${f.Name ? ' - ' + f.Name : ''}`,
      html: `<table style="font-family:system-ui,sans-serif;font-size:15px">${rows}</table>`
    })
  });
  if (!res.ok) return json({ ok: false, error: 'send_failed' }, 502);
  return json({ ok: true });
}
