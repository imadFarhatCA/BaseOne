<script>
  // Color-coded course calendar. GUE rows go to GUE.com; others open an enquiry popup
  // with course name, details, and an email-capture field (delivery wired later).
  import { page } from '$app/stores';
  import { langOf } from '$lib/i18n.js';
  export let courses = [];

  $: it = langOf($page.url.pathname) === 'it';

  const MONTHS = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  // "Mar 20, 2027" / "20 Mar 2027" etc. -> "20 marzo 2027" (Italian only; falls back to the original string)
  function fmtDate(s) {
    if (!it) return s;
    const d = new Date(s);
    if (isNaN(d)) return s;
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }
  // Translate the generated GUE sentence; other details are left untouched.
  function fmtDetails(t) {
    if (!it || !t) return t;
    return t.replace(/^Taught in (.+?) by (.+?)\. Book directly on GUE\.com\.$/, 'Si tiene a $1 con $2. Prenota direttamente su GUE.com.');
  }

  let selected = null;            // course shown in the popup
  let email = '';
  let sent = false;

  function openCourse(c) { selected = c; email = ""; sent = false; failed = false; }
  function close() { selected = null; }
  let failed = false;
  let sending = false;
  async function submit(e) {
    e.preventDefault();
    sending = true; failed = false;
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, course: `${selected.course} (${selected.date})` }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error();
      sent = true;
    } catch { failed = true; }
    finally { sending = false; }
  }
</script>

<div class="cal-legend">
  <span class="cal-key"><i class="dot dot-gue"></i> {it ? 'GUE - prenota su GUE.com' : 'GUE - book on GUE.com'}</span>
  {#if courses.some((c) => c.org !== 'GUE')}
  <span class="cal-key"><i class="dot dot-tdi"></i> {it ? 'Non GUE - chiedi a noi' : 'Non-GUE - enquire with us'}</span>
  {/if}
</div>

<div class="cal-list">
  {#each courses as c}
    <button class="cal-row org-{c.org.toLowerCase()}" type="button" on:click={() => openCourse(c)}>
      <span class="cal-date">{fmtDate(c.date)}</span>
      <span class="cal-main">
        <span class="cal-course">{c.course}</span>
        <span class="cal-instructor">{c.instructor}</span>
      </span>
      <span class="cal-tags">
        <span class="cal-org">{c.org}</span>
        <span class="cal-level">{c.level}</span>
      </span>
    </button>
  {/each}
</div>

{#if selected}
  <div class="course-modal" on:click={close} role="dialog" aria-modal="true">
    <div class="course-card org-{selected.org.toLowerCase()}" on:click|stopPropagation>
      <button class="course-x" on:click={close} aria-label={it ? 'Chiudi' : 'Close'}>×</button>
      <span class="course-badge">{selected.org} · {selected.level}</span>
      <h3>{selected.course}</h3>
      <p class="course-meta">{fmtDate(selected.date)} · {selected.instructor}</p>
      <p class="course-details">{fmtDetails(selected.details)}</p>

      {#if selected.org === 'GUE'}
        <a href={selected.gueUrl} target="_blank" rel="noopener" class="btn btn-teal btn-large course-go">{it ? 'Prenota su GUE.com →' : 'Book on GUE.com →'}</a>
        <p class="course-note">{it ? 'I corsi GUE si prenotano direttamente dal calendario corsi GUE.' : 'GUE courses are booked directly through the GUE class schedule.'}</p>
      {:else if sent}
        <p class="course-sent">{#if it}Grazie, ti contatteremo presto riguardo a <strong>{selected.course}</strong>.{:else}Thanks - we'll be in touch about <strong>{selected.course}</strong> shortly.{/if}</p>
      {:else}
        <form class="course-form" on:submit={submit}>
          <label for="course-email">{it ? 'Lascia la tua email e ti contatteremo per questo corso:' : "Leave your email and we'll contact you about this course:"}</label>
          <div class="course-form-row">
            <input id="course-email" type="email" required placeholder={it ? 'tu@email.com' : 'you@email.com'} bind:value={email} />
            <button type="submit" class="btn btn-teal" disabled={sending}>{sending ? (it ? 'Invio…' : 'Sending…') : (it ? 'Contattatemi' : 'Contact Me')}</button>
          </div>
          {#if failed}<p class="course-note">{#if it}Ops, l'invio non è andato a buon fine. Scrivici a <a href="mailto:info@baseone.it">info@baseone.it</a> o usa WhatsApp.{:else}Sorry, that did not go through. Please email <a href="mailto:info@baseone.it">info@baseone.it</a> or use WhatsApp.{/if}</p>{/if}
        </form>
      {/if}
    </div>
  </div>
{/if}

<style>
  .cal-legend { display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; margin-bottom: 1.75rem; }
  .cal-key { display: inline-flex; align-items: center; gap: .5rem; font-size: .85rem; color: var(--text-muted); font-weight: 600; }
  .dot { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .dot-gue { background: var(--teal); }
  .dot-tdi { background: #e0982a; }

  .cal-list { display: flex; flex-direction: column; gap: .6rem; max-width: 860px; margin: 0 auto; }
  .cal-row {
    display: grid; grid-template-columns: 120px 1fr auto; align-items: center; gap: 1rem;
    width: 100%; text-align: left; cursor: pointer;
    background: #fff; border: 1px solid var(--border);
    border-left: 4px solid var(--teal);
    border-radius: var(--radius-lg); padding: 1rem 1.25rem;
    transition: border-color .2s, box-shadow .2s, transform .2s;
  }
  .cal-row:hover { box-shadow: 0 8px 28px rgba(0,0,0,.1); transform: translateY(-2px); }
  .cal-row.org-tdi { border-left-color: #e0982a; }
  .cal-date { font-weight: 700; color: var(--charcoal); font-size: .9rem; }
  .cal-main { display: flex; flex-direction: column; }
  .cal-course { font-weight: 700; color: var(--charcoal); }
  .cal-instructor { font-size: .82rem; color: var(--text-muted); }
  .cal-tags { display: flex; gap: .4rem; }
  .cal-org, .cal-level {
    font-size: .66rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
    padding: .25rem .6rem; border-radius: 999px;
  }
  .cal-org { background: rgba(26,140,142,.1); color: var(--teal); }
  .org-tdi .cal-org { background: rgba(224,152,42,.12); color: #c47f17; }
  .cal-level { background: rgba(0,0,0,.05); color: var(--text-muted); }

  /* Modal */
  .course-modal {
    position: fixed; inset: 0; z-index: 200; background: rgba(4,8,14,.85);
    display: flex; align-items: center; justify-content: center; padding: 1.5rem;
  }
  .course-card {
    position: relative; background: #fff; border-radius: var(--radius-lg);
    max-width: 480px; width: 100%; padding: 2.25rem; border-top: 5px solid var(--teal);
  }
  .course-card.org-tdi { border-top-color: #e0982a; }
  .course-x { position: absolute; top: 1rem; right: 1.1rem; background: none; border: none; font-size: 1.8rem; cursor: pointer; color: var(--text-muted); line-height: 1; }
  .course-badge { font-size: .7rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--teal); }
  .org-tdi .course-badge { color: #c47f17; }
  .course-card h3 { margin: .5rem 0 .25rem; }
  .course-meta { font-size: .85rem; color: var(--text-muted); margin: 0 0 1rem; }
  .course-details { color: var(--charcoal); line-height: 1.65; margin: 0 0 1.5rem; }
  .course-go { width: 100%; text-align: center; }
  .course-note, .course-sent { font-size: .82rem; color: var(--text-muted); margin: .9rem 0 0; }
  .course-form label { display: block; font-size: .88rem; font-weight: 600; margin-bottom: .6rem; }
  .course-form-row { display: flex; gap: .6rem; }
  .course-form-row input {
    flex: 1; padding: .8rem 1rem; border: 1px solid var(--border); border-radius: 10px; font-size: .95rem;
  }
  .course-form-row input:focus { outline: none; border-color: var(--teal); }
  @media (max-width: 560px) {
    .cal-row { grid-template-columns: 1fr; gap: .4rem; }
    .cal-tags { margin-top: .3rem; }
    .course-form-row { flex-direction: column; }
  }
</style>
