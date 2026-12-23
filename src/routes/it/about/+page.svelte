<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import CtaBlock from '$lib/components/CtaBlock.svelte';
  import GalleryGrid from '$lib/components/GalleryGrid.svelte';
  // import { team } from '$lib/data/team.js';   // hidden - Alessandro & Andrea section dropped

  const logisticsShots = [
    // hidden: { src: '/images-facility/_DSC0505.jpg', alt: 'Base One facility' },
    { src: '/images-facility/IMG_3732.jpg', alt: 'La struttura di Base One' },
    { src: '/images-facility/_DSC0531.jpg', alt: 'L\'imbarcazione subacquea più grande di Base One in mare' },
    { src: '/images-facility/rhib-1315.jpg', alt: 'Ponte del gommone di Base One con panche e rack per bombole, visto da poppa' },
    // hidden: { src: '/images-facility/_DSC0539.jpg', alt: 'Base One blue dive boat at harbour' },
    // hidden: { src: '/images-facility/_DSC0012.jpg', alt: 'Tank storage room with compressor and dive gear' },
    { src: '/images-facility/_DSC0598.jpg', alt: 'Sala riunioni con murale di immersioni in grotta e grande tavolo' },
    { src: '/images-facility/_DSC0568.jpg', alt: 'Aula con tavoli, schermo e lavagna' },
    // hidden: { src: '/images-facility/_DSC0579.jpg', alt: 'SUEX DPV storage and logistics warehouse' },
    { src: '/images-facility/P1010183.jpg', alt: 'Bombole a noleggio allineate e pronte' },
    { src: '/images-facility/P1010175.jpg', alt: 'Pannello di ricarica gas con bombole collegate' },
    { src: '/images-facility/P1010160.jpg', alt: 'La struttura di Base One' },

    { src: '/images-facility/_DSC0015.jpg', alt: 'Stazione gas con compressori, kit per ossigeno pulito e bombole' },
  ];

  const eventsShots = [
    { src: '/images-facility/_DSC0606.jpg', alt: 'Aula con tavoli, tappeto SUEX, schermo e lavagna' },
    { src: '/images-facility/_DSC0615.jpg', alt: 'Piccola sala riunioni con mappa e schermo' },
    { src: '/images-facility/_DSC0574.jpg', alt: 'Banco di ricerca con microscopio e robot subacquei' },
    { src: '/images-facility/_DSC0010.jpg', alt: 'Furgone di supporto di Base One' },
  ];
</script>

<svelte:head><title>La struttura - Base One</title>
  <meta property="og:title" content="La struttura - Base One">
  <meta property="og:description" content="Base One fa parte di AION Group, insieme a SUEX e Blueprint Subsea. Supporto completo per immersioni tecniche a Cala Gonone: ricariche gas, barche, aule, deposito attrezzatura ed eventi.">
  <meta name="description" content="Base One fa parte di AION Group, insieme a SUEX e Blueprint Subsea. Supporto completo per immersioni tecniche a Cala Gonone: ricariche gas, barche, aule, deposito attrezzatura ed eventi.">
</svelte:head>

<!-- ── Hero ─────────────────────────────────────────────────── -->
<PageHero
  image="/images/hero-facility-nb.jpg"
  eyebrow="La struttura"
  heading="Creata da chi ama<br>profondamente l'immersione"
  sub="Una rete viva di collaboratori, istruttori, esploratori e ingegneri, supportata da un'infrastruttura pensata per le immersioni impegnative."
/>

<!-- ── The Group ────────────────────────────────────────────── -->
<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Fa parte di</p>
      <img loading="lazy" decoding="async" class="aion-logo" src="/images/logo-aion.png" alt="AION Group" />
      <p class="lead">Tre marchi, una visione: spingere più in là ciò che è possibile sott’acqua.</p>
    </div>
    <div class="feature-cards">
      <div class="feature-card brand-card reveal-left delay-1"><div class="feature-logo"><img loading="lazy" decoding="async" src="/images/logo.png" alt="Base One" /></div><p>L’hub mediterraneo di AION per operazioni, formazione ed esperienza del cliente.</p></div>
      <div class="feature-card brand-card reveal-up delay-2"><div class="feature-logo"><img loading="lazy" decoding="async" src="/images/logo-suex.svg" alt="SUEX" /></div><p>Veicoli di propulsione subacquea progettati per le prestazioni. DPV pensati per le immersioni in grotta, tecniche e professionali.</p></div>
      <div class="feature-card brand-card reveal-right delay-3"><div class="feature-logo"><img loading="lazy" decoding="async" src="/images/logo-blueprint.png" alt="Blueprint Subsea" /></div><p>Tecnologia subacquea e soluzioni di rilievo. Strumenti di precisione per la mappatura subacquea e la raccolta dati.</p></div>
    </div>
  </div>
</section>

<!-- Hidden: Precision on the surface quote
<div class="quote-divider blur-reveal"><p class="brand-line">Precision on the surface. Capability below.</p></div>
-->

<!-- ── Logistics: Built for Serious Operations + gallery ─────── -->
<section class="section" id="the-facility">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Logistica</p>
      <h2>Pensata per le operazioni serie</h2>
      <p class="lead">Tutto ciò che serve, sul posto. Niente che ti intralci.</p>
    </div>
    <div class="feature-cards">
      <div class="feature-card reveal-left delay-1"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/rib-boat.svg" alt="" /></div><h3>Flotta di barche</h3><p>Gommoni costruiti appositamente per le immersioni e un’imbarcazione più grande, progettati come piattaforme di lavoro professionali, con skipper esperti a supporto di tutte le operazioni in mare.</p></div>
      <div class="feature-card reveal-right delay-2"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/classroom.svg" alt="" /></div><h3>Aule</h3><p>4 sale dedicate a briefing, debriefing, lezioni di teoria e a tutta l’attività in aula, con monitor, lavagne, internet ad alta velocità e aria condizionata.</p></div>
      <div class="feature-card reveal-left delay-3"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/gauge.svg" alt="" /></div><h3>Stazione di ricarica</h3><p>Aria, Nitrox, Trimix e miscele personalizzate da una stazione gas certificata TÜV, dotata di compressori BAUER e booster per ossigeno MPS.</p></div>
      <div class="feature-card reveal-right delay-1"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/charging.png" alt="" /></div><h3>Stazione di ricarica elettrica</h3><p>Aree dedicate alla ricarica e alla gestione delle batterie di DPV, luci, fotocamere e attrezzatura di missione, per mantenere ogni sistema ordinato e pronto tra un’operazione e l’altra.</p></div>
      <div class="feature-card reveal-left delay-2"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/mask.svg" alt="" /></div><h3>Noleggio attrezzatura</h3><p>Sistemi Halcyon backmount e sidemount selezionati, DPV SUEX, luci primarie, reel, bombole, accessori e telai JJ-CCR. L’attrezzatura viene mantenuta, ispezionata e preparata prima dell’uso.</p></div>
      <div class="feature-card reveal-right delay-3"><div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/storage-box.svg" alt="" /></div><h3>Deposito e sicurezza</h3><p>Deposito notturno sicuro dell’attrezzatura, vasche di risciacquo dedicate e una sala asciugatura climatizzata con deumidificazione per mute umide, mute stagne, sottomute e attrezzatura per immersioni tecniche.</p></div>
    </div>
    <div class="mt-lg">
      <GalleryGrid images={logisticsShots} columns={3} />
    </div>
  </div>
</section>

<!-- ── Events Support ───────────────────────────────────────── -->
<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Supporto per eventi</p>
      <h2>Una base per incontri di alto livello</h2>
      <p class="lead">Base One accoglie aziende, agenzie, produttori, organizzazioni specializzate, team professionali e gruppi premium in una delle località costiere più spettacolari della Sardegna. Dai test di prodotto alle settimane di formazione, dagli eventi per partner al supporto per spedizioni e alle esperienze di gruppo su misura, mettiamo a disposizione barche, gas, accesso all’acqua, supporto per l’attrezzatura, logistica e conoscenza del territorio per far funzionare al meglio anche i progetti più complessi.</p>
    </div>
    <GalleryGrid images={eventsShots} columns={4} />
    <div class="text-center mt-lg scale-reveal">
      <a href="/it/plan#contact" class="btn btn-teal btn-large">Pianifica il tuo evento →</a>
    </div>
  </div>
</section>

<!-- ── Core Values ──────────────────────────────────────────── -->
<section class="section">
  <div class="container-narrow">
    <div class="section-header blur-reveal">
      <p class="section-label">Cosa ci guida</p>
      <h2>I nostri valori</h2>
    </div>
    <div class="steps">
      <div class="step reveal-left delay-1"><div class="step-num">01</div><h3>Eccellenza</h3><p>La ricerca costante di fare le cose per bene: nella formazione, nelle operazioni e nel modo in cui trattiamo l’ambiente.</p></div>
      <div class="step reveal-right delay-2"><div class="step-num">02</div><h3>Comunità</h3><p>Istruttori, esploratori, studenti, ingegneri: ogni punto di vista rafforza l’insieme.</p></div>
      <div class="step reveal-left delay-3"><div class="step-num">03</div><h3>Ambiente</h3><p>Ogni piano di immersione deve lasciare il luogo meglio di come lo abbiamo trovato. Nessuna eccezione.</p></div>
      <div class="step reveal-right delay-4"><div class="step-num">04</div><h3>Innovazione</h3><p>L’immersione progredisce quando le persone sono pronte a mettere in discussione, testare e migliorare.</p></div>
    </div>
  </div>
</section>

<!-- ── HIDDEN (dropped for now - kept for later cleanup) ──────
  Dropped: The Story intro, The Team (Alessandro & Andrea), The Facility blurb, A Day at Base One
  (moved to Diving page), The Living Network.

<section class="section"><div class="container-narrow">
  <p class="section-label">The Story</p>
  <h2>A place built around contribution, not ownership.</h2>
  <p class="lead">Base One is shaped by the people who teach here, guide here, test here, return here, and invest their energy here.</p>
</div></section>

<section class="team-section">… team grid with Alessandro & Andrea …</section>

<section class="section section-dark"><div class="container-narrow">
  <p class="section-label teal-light">The Network</p>
  <h2>A Living Network</h2>
  <ul class="dot-list">… GUE instructors / technical divers / engineers / scientists / new divers …</ul>
</div></section>
─────────────────────────────────────────────────────────── -->

<div class="image-divider scale-reveal" style="background-image:url('/images/divider-about.jpg')"></div>

<CtaBlock
  heading="Vieni a far parte di Base One"
  text="Che tu sia qui per insegnare, imparare, esplorare, testare o semplicemente immergerti bene, sei il benvenuto."
  primaryLabel="Pianifica il viaggio"
  primaryHref="/it/plan/"
  secondaryLabel="Contattaci"
  secondaryHref="/it/plan/#contact"
/>

<style>
  /* Brand cards: no hover highlight */
  :global(.brand-card:hover) { border-color: var(--border); box-shadow: none; }
  :global(.brand-card:hover .feature-logo img) { filter: brightness(0) invert(0.4); }

  .mt-lg { margin-top: 2.5rem; }
  .aion-logo { display: block; height: 64px; width: auto; margin: 0 auto .5rem; }
</style>
