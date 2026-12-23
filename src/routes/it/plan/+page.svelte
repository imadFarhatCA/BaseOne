<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import TripSimulator from '$lib/components/TripSimulator.svelte';
  import Faq from '$lib/components/Faq.svelte';

  let showForm = false;
  let status = '';
  let sending = false;

  async function sendInquiry(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending = true; status = '';
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'failed');
      status = 'ok'; form.reset();
    } catch {
      status = 'error';
    } finally { sending = false; }
  }

  const faqs = [
    { q: 'Quale brevetto ed esperienza servono?', a: 'Il brevetto richiesto dipende dall’attività prevista. Le immersioni in grotta, tecniche, su relitto, con CCR e con DPV vengono organizzate in base a brevetto, esperienza recente, capacità del team e condizioni del momento. Il solo brevetto non basta a stabilire l’idoneità di un sito.' },
    { q: 'Posso venire senza un team già formato?', a: 'Sì. Chi arriva senza compagno di immersione o senza un team completo dovrebbe contattarci in anticipo, così valutiamo le soluzioni adatte. In base a brevetto, esperienza, obiettivi, date e disponibilità, Base One può organizzare un team adeguato o offrire immersioni guidate su richiesta.' },
    { q: 'Come vengono scelti i siti di immersione e i piani giornalieri?', a: 'I siti di immersione sono confermati dal team di Base One in base allo stato del mare, alle condizioni della grotta, alle qualifiche dei subacquei, all’esperienza recente, al runtime previsto e agli obiettivi del team. Cerchiamo sempre di tenere conto delle preferenze di ciascuno, ma i piani possono cambiare quando le condizioni ambientali o operative lo richiedono.' },
    { q: 'Con quanto anticipo devo prenotare?', a: 'Si consiglia di prenotare in anticipo, soprattutto per immersioni in grotta, supporto guidato, noleggio DPV, elio, miscele speciali e logistica per team privati. La disponibilità dipende da date, esigenze di imbarcazione, attrezzatura e livello di supporto operativo richiesto.' },
    { q: 'Come ricevo una stima o un preventivo?', a: 'Per le immersioni standard puoi ottenere una prima stima con il simulatore di Pianifica il viaggio. I programmi in grotta, i corsi, i team privati, le operazioni professionali e i progetti con i produttori vengono valutati e quotati singolarmente.' },
  ];
</script>

<svelte:head><title>Pianifica il viaggio - Base One</title>
  <meta property="og:title" content="Pianifica il viaggio - Base One">
  <meta property="og:description" content="Pianifica il tuo viaggio di immersioni in grotta a Cala Gonone, in Sardegna. Contatta Base One per la pianificazione delle immersioni, consigli su dove dormire e iscrizione ai corsi.">
  <meta name="description" content="Pianifica il tuo viaggio di immersioni in grotta a Cala Gonone, in Sardegna. Contatta Base One per la pianificazione delle immersioni, consigli su dove dormire e iscrizione ai corsi.">
</svelte:head>

<PageHero
  image="/images/alt-diving-1.jpg"
  eyebrow="Pianifica il viaggio"
  heading="Parti dall'idea.<br>L'esperienza la costruiamo insieme."
  sub="Corsi, immersioni in grotta, progetti, logistica, test, eventi: dicci dove vuoi arrivare."
/>

<section class="section">
  <div class="container-narrow">
    <p class="section-label reveal-left">Il confronto</p>
    <h2 class="reveal-left delay-1">Qui non esiste un pacchetto standard, solo una conversazione su ciò che vuoi costruire.</h2>
    <p class="lead mt-sm reveal-left delay-2">Non ci sono due subacquei che arrivano con lo stesso obiettivo. Alcuni vengono per un corso di grotta, altri per proseguire il percorso, organizzare un team o seguire il test di un prodotto.</p>
    <p class="lead mt-sm reveal-left delay-3">Per le immersioni standard puoi ottenere una prima stima con il simulatore di Pianifica il viaggio, mentre i programmi per team, corsi, attività professionali e produttori vengono quotati singolarmente.</p>
  </div>
</section>

<section class="section section-dark sim-section">
  <div class="container">
    <div class="section-header reveal">
      <p class="section-label" style="color:var(--teal-light)">Simulatore di viaggio</p>
      <h2 style="color:#fff">Costruisci la tua stima</h2>
      <p class="lead" style="color:rgba(255,255,255,0.65)">Segui passo dopo passo il tuo viaggio e ottieni in pochi secondi un dettaglio indicativo dei costi.</p>
    </div>
    <TripSimulator />
  </div>
</section>

<section class="section section-alt" id="contact">
  <div class="container" style="max-width:720px;">
    <div class="section-header reveal">
      <div class="eyebrow">Contattaci</div>
      <h2>Parlaci dei tuoi piani</h2>
      <p class="lead">Raccontaci del tuo team, della tua esperienza, dei tuoi obiettivi e delle date che preferisci. Di norma rispondiamo entro 24 ore con le opzioni più adatte.</p>
    </div>

    <div class="contact-tiles reveal">
      <a href="https://wa.me/393403430380" target="_blank" rel="noopener" class="contact-tile tile-wa">
        <span class="tile-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488"/></svg>
        </span>
        <span class="tile-eyebrow">Il modo più rapido per contattarci</span>
        <span class="tile-title">Scrivici su WhatsApp</span>
      </a>
      <button type="button" class="contact-tile tile-form" class:active={showForm} aria-expanded={showForm} aria-controls="contactForm" on:click={() => showForm = !showForm}>
        <span class="tile-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/></svg>
        </span>
        <span class="tile-eyebrow">Preferisci l’email?</span>
        <span class="tile-title">Compila il modulo</span>
      </button>
    </div>

    {#if showForm}
    <form id="contactForm" class="contact-form" on:submit={sendInquiry}>
      <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
      <div class="form-grid">
        <div class="form-field">
          <label for="firstName">Nome</label>
          <input type="text" id="firstName" name="firstname" required>
        </div>
        <div class="form-field">
          <label for="lastName">Cognome</label>
          <input type="text" id="lastName" name="lastname" required>
        </div>
        <div class="form-field full">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required>
        </div>
        <div class="form-field">
          <label for="phone">Telefono / WhatsApp</label>
          <input type="tel" id="phone" name="phone">
        </div>
        <div class="form-field">
          <label for="interest">Mi interessa</label>
          <select id="interest" name="interest">
            <option value="">Seleziona...</option>
            <option value="cave-diving">Immersioni in grotta</option>
            <option value="non-cave-diving">Immersioni non in grotta</option>
            <option value="training">Corsi / Formazione</option>
            <option value="exploration">Esplorazione / Progetti</option>
            <option value="equipment">Attrezzatura / Logistica</option>
            <option value="team-event">Team / Evento</option>
            <option value="other">Altro</option>
          </select>
        </div>
        <div class="form-field full">
          <label for="dates">Date preferite</label>
          <input type="text" id="dates" name="dates" placeholder="es. 15–22 giugno 2026">
        </div>
        <div class="form-field full">
          <label for="message">Parlaci dei tuoi piani</label>
          <textarea id="message" name="message" placeholder="Come possiamo aiutarti?" required></textarea>
        </div>
        <div class="form-field full">
          <button type="submit" class="btn btn-teal btn-large" style="width:100%;" id="submitBtn" disabled={sending}>{sending ? 'Invio…' : 'Invia richiesta'}</button>
        </div>
      </div>
      <div id="formStatus" role="status" style="text-align:center; margin-top:1rem; font-size:0.95rem;">
        {#if status === 'ok'}Grazie, la tua richiesta è stata inviata. Ti risponderemo presto via email.{/if}
        {#if status === 'error'}Purtroppo non siamo riusciti a inviare la tua richiesta. Scrivici su <a href="https://wa.me/393403430380" target="_blank" rel="noopener">WhatsApp</a> o via email a <a href="mailto:info@baseone.it">info@baseone.it</a>.{/if}
      </div>
    </form>
    {/if}

  </div>
</section>


<!-- ── FAQ ──────────────────────────────────────────────────── -->
<section class="section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Da sapere</p>
      <h2>Domande frequenti</h2>
    </div>
    <Faq items={faqs} />
  </div>
</section>

<div class="image-divider scale-reveal" style="background-image:url('/images/divider-plan.jpg'); background-position:center 52%"></div>

<section class="section section-dark cta-block">
  <div class="container reveal">
    <h2>Per chi dall’immersione vuole di più</h2>
    <p class="lead" style="color:var(--text-light);">Qualunque cosa ti abbia portato qui, ti aiuteremo a sfruttarla al meglio.</p>
  </div>
</section>

<style>
  .contact-tiles {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
    margin: 2rem 0;
  }
  .contact-tile {
    aspect-ratio: 1 / 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding: 1.5rem;
    text-align: center;
    text-decoration: none;
    border: none;
    border-radius: var(--radius-lg);
    font-family: inherit;
    cursor: pointer;
    color: #fff;
    transition: transform .25s, box-shadow .25s;
  }
  .contact-tile:hover { transform: translateY(-3px); }
  .tile-wa {
    background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
    box-shadow: 0 8px 24px rgba(37,211,102,.25);
  }
  .tile-wa:hover { box-shadow: 0 14px 36px rgba(37,211,102,.35); }
  .tile-form {
    background: linear-gradient(135deg, var(--teal) 0%, #0b4f5c 100%);
    box-shadow: 0 8px 24px rgba(0,0,0,.18);
  }
  .tile-form:hover, .tile-form.active { box-shadow: 0 14px 36px rgba(0,0,0,.28); }
  .tile-form.active { outline: 3px solid rgba(255,255,255,.55); outline-offset: -8px; }
  .tile-icon {
    width: 60px; height: 60px;
    background: rgba(255,255,255,.18);
    border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: .5rem;
  }
  .tile-eyebrow {
    font-size: .7rem;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: rgba(255,255,255,.85);
  }
  .tile-title { font-size: 1.25rem; font-weight: 700; line-height: 1.2; }
  .contact-form { margin-top: 2.5rem; }

  @media (max-width: 540px) {
    .contact-tiles { gap: .75rem; }
    .contact-tile { padding: 1rem; }
    .tile-icon { width: 48px; height: 48px; }
    .tile-title { font-size: 1rem; }
    .tile-eyebrow { font-size: .62rem; }
  }
</style>
