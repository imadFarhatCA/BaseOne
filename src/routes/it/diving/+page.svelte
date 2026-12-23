<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import CtaBlock from '$lib/components/CtaBlock.svelte';
  import CaveTimeline from '$lib/components/CaveTimeline.svelte';
  import BigCta from '$lib/components/BigCta.svelte';
  import VideoSection from '$lib/components/VideoSection.svelte';
  import { openWater } from '$lib/data/openWater.it.js';
</script>

<svelte:head><title>Immersioni in grotta in Sardegna - Base One</title>
  <meta property="og:title" content="Immersioni in grotta in Sardegna - Base One">
  <meta property="og:description" content="Immersioni in grotta, su relitti e in acque libere nel Golfo di Orosei, a Cala Gonone: una delle migliori mete d’Europa per il cave diving, con guida e supporto di Base One.">
  <meta name="description" content="Immersioni in grotta, su relitti e in acque libere nel Golfo di Orosei, a Cala Gonone: una delle migliori mete d’Europa per il cave diving, con guida e supporto di Base One.">
</svelte:head>

<!-- ── Hero ─────────────────────────────────────────────────── -->
<PageHero
  image="/images/hero-diving.jpg"
  credit="JP Bresser"
  eyebrow="Immersioni in grotta in Sardegna"
  heading="Immergiti in un luogo<br>ancora selvaggio"
  sub="Sistemi di grotte di straordinaria bellezza, varietà e potenziale, supportati da una logistica pensata per le immersioni impegnative."
/>

<!-- ── Intro (condensed: lead visible, long copy in Read more for SEO) ── -->
<section class="section">
  <div class="container-narrow">
    <p class="section-label reveal-left">L’ambiente</p>
    <h2 class="reveal-left delay-1">Una delle ultime coste selvagge del Mediterraneo.</h2>
    <p class="lead mt-sm reveal-left delay-2">Il Golfo di Orosei è uno degli ultimi tratti di costa italiana senza edifici né strade costiere. Lungo quaranta chilometri di costa calcarea selvaggia, alte scogliere bianche scendono in acque turchesi e nascondono centinaia di grotte, asciutte e sommerse, tra cui alcuni dei più lunghi sistemi di grotte sottomarine d’Europa.</p>
    <details class="read-more reveal-left delay-3">
      <summary>Scopri di più sulla geologia</summary>
      <p class="mt-sm">Queste sorgenti d’acqua dolce sono modellate dall’intrusione di acqua salata dal mare, che crea ambienti di grotta stratificati con acqua dolce e marina. Speleotemi, concrezioni e livelli variabili dei passaggi mostrano che molte di queste grotte erano asciutte in diversi periodi di livello del mare dell’era glaciale. Passaggi ramificati, sifoni e lunghe gallerie poco profonde fanno del Golfo di Orosei una delle principali destinazioni europee per le immersioni in grotta, e un vasto labirinto ancora in esplorazione.</p>
      <p class="mt-sm">La maggior parte dei sistemi di grotte poco profondi del Golfo di Orosei ha profondità medie tra 6 e 12 metri. La temperatura dell’acqua salata è di solito superiore a 22°C, mentre i tratti d’acqua dolce possono essere intorno ai 15°C. Queste condizioni permettono lunghi tempi di fondo e decompressione minima.</p>
      <p class="mt-sm">Altri sistemi sono più profondi e complessi e richiedono una pianificazione avanzata, esposizioni più lunghe e decompressione a tappe: un terreno ideale per subacquei esperti in grotta con rebreather.</p>
    </details>
  </div>
</section>

<!-- ── The Caves (tabs) ─────────────────────────────────────── -->
<CaveTimeline />

<!-- ── Open Water & Wrecks ──────────────────────────────────── -->
<CaveTimeline
  items={openWater}
  label="Oltre le grotte"
  heading="Acque libere e relitti"
  lead="Non tutte le immersioni nel Golfo di Orosei sono in ambiente chiuso. Oltre alle grotte, la zona offre relitti in acque limpide, pareti, siti costieri poco profondi, caverne e luoghi riparati ideali per subacquei ricreativi, immersioni di riscaldamento e sviluppo delle abilità prima della formazione avanzata in grotta, tecnica o CCR."
/>

<!-- ── Book Now ─────────────────────────────────────────────── -->
<BigCta
  heading="Pronto a tuffarti?"
  text="Dai sistemi di grotte ai relitti e alle acque libere: scegli i tuoi giorni di immersione e lascia la logistica a Base One."
  label="Verifica la disponibilità"
  href="/it/plan"
/>

<!-- ── How It Works (brought from the Facility page) ────────── -->
<section class="section">
  <div class="container-narrow">
    <div class="section-header blur-reveal">
      <p class="section-label">Una giornata a Base One</p>
      <h2>Come funziona</h2>
    </div>
    <div class="steps">
      <div class="step reveal-left delay-1"><div class="step-num">01</div><h3>Preparazione</h3><p>Prepara l’attrezzatura, controlla il gas, carica la barca. Tutto è carico e pronto.</p></div>
      <div class="step reveal-right delay-2"><div class="step-num">02</div><h3>Briefing</h3><p>Rivedere. Discutere. Confermare. Si ripassa il piano, si valutano le condizioni e ci si assicura che ognuno conosca il proprio ruolo.</p></div>
      <div class="step reveal-left delay-3"><div class="step-num">03</div><h3>Immersione</h3><p>In barca verso il sito. Vestizione. Immergiti con sicurezza e non dimenticare di divertirti.</p></div>
      <div class="step reveal-right delay-4"><div class="step-num">04</div><h3>Rientro</h3><p>Risciacquo dell’attrezzatura, scarico dei dati e debriefing dell’immersione: cosa ha funzionato e cosa va migliorato.</p></div>
      <div class="step reveal-left delay-5"><div class="step-num">05</div><h3>Ricarica</h3><p>Tutto sotto carica. Rabbocchi. Pianificazione. DPV e luci in carica, bombole riempite, l’immersione di domani già programmata.</p></div>
      <div class="step reveal-right delay-5"><div class="step-num">06</div><h3>Relax</h3><p>Si stacca e si riparte: del buon cibo, un Aperol in mano e gli amici intorno al tavolo.</p></div>
    </div>
  </div>
</section>

<!-- ── Video ────────────────────────────────────────────────── -->
<VideoSection
  eyebrow="Guardalo in movimento"
  heading="Uno sguardo sotto la superficie"
  src="/videos/grotte.mp4"
  poster="/videos/grotte.jpg"
/>

<div class="image-divider scale-reveal" style="background-image:url('/images/divider-diving.jpg')"></div>

<CtaBlock
  heading="Pianifica i tuoi giorni di immersione"
  text="Dalle prime immersioni in grotta al supporto per spedizioni di più giorni."
  primaryLabel="Pianifica i tuoi giorni di immersione"
  primaryHref="/it/plan/"
  secondaryLabel="Parla con noi"
  secondaryHref="/it/plan/#contact"
/>

<style>
  .read-more { margin-top: 1rem; }
  .read-more summary {
    cursor: pointer; color: var(--teal); font-weight: 700; font-size: .9rem;
    list-style: none;
  }
  .read-more summary::-webkit-details-marker { display: none; }
  .read-more summary::before { content: '+ '; }
  .read-more[open] summary::before { content: '– '; }
  .read-more p { color: var(--text-muted); font-size: .95rem; line-height: 1.75; }
</style>
