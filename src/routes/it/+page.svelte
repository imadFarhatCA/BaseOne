<script>
  import PhotoGallery from '$lib/components/PhotoGallery.svelte';
  import TrailerSection from '$lib/components/TrailerSection.svelte';
  // import VideoReel from '$lib/components/VideoReel.svelte';  // 4 vertical reels - hidden, to be placed elsewhere
  import GalleryGrid from '$lib/components/GalleryGrid.svelte';
  import Faq from '$lib/components/Faq.svelte';

  import { onMount } from 'svelte';


  // ── Base One Experience ──
  const experienceShots = [
    { src: '/images-experience/exp-1.jpg', alt: 'Subacqueo in muta stagna e rebreather su una barca in mare' },
    { src: '/images-experience/exp-3.jpg', alt: 'Subacqueo che sistema il cappuccio prima di un\'immersione' },
    { src: '/images-experience/exp-5.jpg', alt: 'Subacqueo tecnico in muta stagna e rebreather a bordo della barca' },
    { src: '/images-experience/exp-7.jpg', alt: 'Subacquei in muta stagna seduti sulla barca prima di un\'immersione' },
    { src: '/images-experience/exp-8.jpg', alt: 'Subacquei che controllano l\'attrezzatura prima di un\'immersione' },
    { src: '/images-experience/exp-9.jpg', alt: 'Subacquei che trasportano l\'attrezzatura lungo la costa rocciosa' },
  ];

  // ── Topside activities (for non-divers) - verified placeholders, swap later ──
  const topsideShots = [
    { src: 'https://images.unsplash.com/photo-1604537466158-719b1972feb8?w=900&q=70&auto=format&fit=crop', alt: 'Kayak su acqua calma', caption: 'Kayak' },
    { src: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=900&q=70&auto=format&fit=crop', alt: 'Arrampicata sopra il mare', caption: 'Arrampicata' },
    { src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=70&auto=format&fit=crop', alt: 'Escursione verso la montagna', caption: 'Escursionismo e trekking' },
    { src: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900&q=70&auto=format&fit=crop', alt: 'Snorkeling in acqua blu', caption: 'Snorkeling con DPV' },
  ];

  const faqs = [
    { q: 'Devo essere un subacqueo brevettato per venire?', a: 'No. Base One è pensato per subacquei esigenti, ma Cala Gonone è anche un posto splendido da visitare: chi non si immerge può fare snorkeling, kayak, escursioni, arrampicata ed esplorare mentre il suo gruppo è in acqua.' },
    { q: 'Per quale livello di subacqueo è pensato Base One?', a: 'Per tutti, dal subacqueo ricreativo fino alle immersioni in grotta avanzate e in CCR. Organizziamo corsi GUE a partire da Fundamentals, oltre a immersioni guidate in grotta, su reef e in acque libere.' },
    { q: 'Qual è la stagione delle immersioni?', a: 'La maggior parte delle immersioni e dei corsi si svolge da aprile a novembre, con acqua calda e limpida e lunghi tempi di fondo. Fuori stagione è possibile immergersi su richiesta.' },
    { q: 'Potete aiutarmi con alloggio e trasferimenti?', a: 'Sì. Collaboriamo con hotel e appartamenti locali e possiamo organizzare i trasferimenti da e per l\'aeroporto: a Cala Gonone non ti servirà l\'auto.' },
    { q: 'Come ricevo un preventivo?', a: 'Usa la pagina Pianifica il viaggio per dirci cosa vuoi fare: costruiremo un piano su misura per immersioni, formazione e soggiorno.' },
    { q: 'Come si arriva?', a: 'Vola a Olbia o a Cagliari, oppure prendi un traghetto dalla penisola, poi prosegui in auto fino a Cala Gonone. Possiamo organizzare i trasferimenti.', href: '/it/cala-gonone', linkLabel: 'Scopri come arrivare a Cala Gonone' },
  ];

  // Torch (cursor/tilt spotlight) effect on the hero - set to true to bring it back (currently off)
  const TORCH_ENABLED = false;
  let mx = 50, my = 50;
  let showGyroBtn = false;
  let gyroActive = false;

  function onMouseMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width) * 100;
    my = ((e.clientY - r.top) / r.height) * 100;
  }

  function onOrient(e) {
    mx = Math.min(100, Math.max(0, 50 + (e.gamma / 45) * 50));
    my = Math.min(100, Math.max(0, 50 + ((e.beta - 30) / 45) * 50));
  }

  async function enableGyro() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === 'granted') {
        window.addEventListener('deviceorientation', onOrient);
        gyroActive = true;
        showGyroBtn = false;
      }
    } else {
      window.addEventListener('deviceorientation', onOrient);
      gyroActive = true;
      showGyroBtn = false;
    }
  }

  onMount(() => {
    // Show button only on touch devices that support orientation
    if (window.matchMedia('(hover: none)').matches && typeof DeviceOrientationEvent !== 'undefined') {
      showGyroBtn = true;
    }
    return () => window.removeEventListener('deviceorientation', onOrient);
  });
</script>

<svelte:head><title>Base One | Immersioni in grotta e formazione tecnica in Sardegna</title>
  <meta property="og:title" content="Base One | Immersioni in grotta e formazione tecnica in Sardegna">
  <meta property="og:description" content="Diving center tecnico a Cala Gonone, in Sardegna: immersioni in grotta, corsi GUE, operazioni con DPV ed esplorazione, per subacquei esigenti.">
  <meta name="description" content="Diving center tecnico a Cala Gonone, in Sardegna: immersioni in grotta, corsi GUE, operazioni con DPV ed esplorazione, per subacquei esigenti.">
</svelte:head>

<section class="hero" role="region" aria-label="Hero" on:mousemove={onMouseMove}>
  <div class="hero-bg" style="background-image:url('/images/divider-cave.jpg')"></div>
  {#if TORCH_ENABLED}
  <div class="hero-spotlight" style="--mx:{mx}%;--my:{my}%"></div>
  {#if showGyroBtn}
    <div class="gyro-prompt">
      <div class="gyro-prompt-inner">
        <div class="gyro-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 283.46 283.46" width="64" height="64">
            <path fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="4" d="M253.41,151.28c-.12,0-.24-.38-.39-.38l-.58.57c.99,5.13.09,10.51-.09,15.71-1.6,1.5-4.81,5.85-6.85,6.18-1.8.29-10.91.34-12.6.01-1.94-.37-4.01-4.17-6.35-4.32-2.8-.18-5.45,4.01-7.09,4.32-1.42.27-9.97.26-11.42-.01-1.8-.33-2.89-2.56-4.19-3.31-4.81-2.75-6.01,2.63-9.34,3.23-1.43.26-11.43.3-12.33-.11-1.33-.6-3.65-4.14-5.72-4.17-2.36-.03-4.59,3.8-6.8,4.29-1.49.33-7.74.3-9.4.09-3.24-.4-5.96-3.6-8.23-4.42-1.89-.68-4.01-.03-5.92-.63-2.18,1.18-3.05,4.95-5.59,5.41-5.41.99-14.18-.46-20.13,0-5.24.41-6.55,5.08-10.73,7.43l-19.23.43c-.5.36.16,3.43-1.23,4.77-1.67,1.61-8.51.43-11.06.78-.92.13-1.41.7-2.33.83-2.84.4-12.64-.73-14.26.34-.57.37-.84,1.41-1.04,1.52-.41.24-5.9.16-6.75,0-1.36-.27-1.05-1.09-1.62-1.51-1.42-1.04-11.2.02-13.87-.35-.87-.12-1.43-.74-1.97-.79-6.41-.55-15.29.86-16.38-7.7l.02-76.59c-.04-2.69,3.28-6.65,5.8-7.22,1.65-.38,4.03.04,5.83-.09,2.71-.18,4.83-.9,7.1-1.19,3.75-.47,8.42.41,12.25.01,1.78-.19,1.76-1.12,2.04-1.18.87-.19,6.48-.14,7.33.09,6.17,1.67,9.42.35,15.11,1.07,1.21.15,1.67,1.01,2.76,1.18,2.75.44,6.7,0,9.43.44,3.01.48,2.02,4.26,4.38,4.7l17.57.19c2.01,1.44,5.61,6.85,8.09,7.3,2.61.48,5.76-.35,8.25-.39,3-.05,12.19-.5,14.44.19,1.69.52,4.27,4.14,4.98,5.77,1.62-.44,3.8-.17,5.28-.6,1.94-.57,5.44-4.06,7.5-4.73,1.05-.34,10.51-.46,11.55-.15,1.24.85,2.35,3.18,3.6,3.89,4.05,2.33,6.48-3.57,9.88-3.98,1.53-.18,10.26-.25,11.38.09,1.35.4,1.16,2.21,1.55,2.59.25.25,3.87,1.71,4.45,1.71,2.62,0,4.75-2.99,6.7-4.4h12.58c.66,1.86,3.73,4.37,5.58,4.41,3.5.08,4.74-3.92,7.12-4.37,1.65-.32,10.86-.27,12.6.01,1.92.32,1.57,1.54,2.37,2.36,1.37,1.42,3.59,2.51,4.37,4.33.93,2.19.45,4.61.6,6.9.16,2.53.92,5.3.09,7.92l.5.57h14.21c.71,0,1.3,2.28,1.38,2.96.4,3.49.32,11.04.02,14.62-.09,1.01-.48,3.34-1.79,3.34-4.46,0-8.96.12-13.42,0ZM259.02,135.58c-6.47,1.36-4.79,11.56,2.58,9.68,5.13-1.3,3.44-10.95-2.58-9.68Z"/>
          </svg>
        </div>
        <p class="gyro-title">Muovi la luce</p>
        <p class="gyro-sub">Inclina il telefono per esplorare la grotta</p>
        <button class="gyro-confirm" on:click={enableGyro}>Attiva</button>
      </div>
    </div>
  {/if}
  {/if}
  <div class="hero-content">
    <div class="eyebrow stone">Cala Gonone, Sardegna</div>
    <h1>Costruito per la maestria,<br>pronto a tutto</h1>
    <p class="hero-sub">Formazione in immersioni in grotta e tecniche, progetti di esplorazione e logistica da spedizione per singoli e team a Cala Gonone, in Sardegna</p>
    <ul class="hero-highlights">
      <li>Grotta e CCR</li><li>Tecnico e acque libere</li><li>Centro formazione GUE</li><li>AION Group</li>
    </ul>
    <div class="hero-buttons">
      <a href="/it/plan" class="btn btn-teal btn-large">Prenota ora</a>
      <a href="/it/diving" class="btn btn-ghost btn-large">Scopri le immersioni</a>
    </div>
  </div>
</section>

<!-- Hidden: info cards
<div class="info-cards-wrap">
  <div class="info-cards">
    <div class="info-card reveal-left delay-1">
      <span class="info-card-icon">◎</span>
      <span class="info-card-label">Location</span>
      <span class="info-card-value">Cala Gonone, Sardinia</span>
      <span class="info-card-sub">Gulf of Orosei</span>
    </div>
    <div class="info-card reveal-up delay-2">
      <span class="info-card-icon">◈</span>
      <span class="info-card-label">Part of</span>
      <span class="info-card-value">AION Group</span>
      <span class="info-card-sub">Base One · SUEX · Blueprint Subsea</span>
    </div>
    <div class="info-card reveal-right delay-3">
      <span class="info-card-icon">◉</span>
      <span class="info-card-label">Training Standard</span>
      <span class="info-card-value">GUE Training Center</span>
      <span class="info-card-sub">Fundamentals through Cave &amp; CCR</span>
    </div>
  </div>
</div>
-->

<section class="section">
  <div class="container-narrow">
    <p class="section-label reveal-left">Il luogo</p>
    <h2 class="reveal-left delay-1">Dove le montagne incontrano il mare e iniziano le grotte.</h2>
    <p class="lead mt-sm reveal-left delay-2">Base One non è il classico diving da villaggio turistico. È una base specializzata in immersioni in grotta, formazione tecnica, tecnologia subacquea ed esplorazione, a Cala Gonone, sulla selvaggia costa orientale della Sardegna. Qui scogliere calcaree spettacolari si tuffano in un'acqua azzurra e limpida, e alcuni dei migliori sistemi di grotte d'Europa si trovano appena al largo, in uno degli angoli più belli dell'isola.</p>
    <!-- Hidden: bullets
    <ul class="check-list mt-md">
      <li class="reveal-left delay-1">Extraordinary cave-diving sites of remarkable variety, accessible by boat directly from Base One in Cala Gonone</li>
      <li class="reveal-right delay-2">GUE diving courses from Fundamentals to advanced cave, technical, and CCR training, including instructor development.</li>
      <li class="reveal-left delay-3">SUEX DPV rental, support, test centre, and field-proven operational know-how</li>
      <li class="reveal-right delay-4">A community of selected GUE and non-GUE instructors, explorers, and professionals who raise the bar</li>
    </ul>
    -->
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal"><p class="section-label">Quattro pilastri</p><h2>Tutto ciò che offre Base One</h2></div>
    <div class="pillars">
      <div class="pillar-card reveal-left delay-1"><ul class="tag-list"><li>Grotta</li><li>Relitti</li><li>Opzioni ricreative</li></ul><h3>Immersioni</h3><p>I sistemi di grotte del Golfo di Orosei: passaggi poco profondi, grotte con grandi flussi d'acqua, gallerie strette, zone di aloclino, gallerie di speleotemi e frontiere di esplorazione profonda.</p><a href="/it/diving" class="pillar-link">Scopri le immersioni →</a></div>
      <div class="pillar-card reveal-right delay-2"><ul class="tag-list"><li>GUE</li><li>TDI</li><li>IANTD</li></ul><h3>Formazione</h3><p>Una crescita reale in un ambiente plasmato da operazioni attive. Corsi GUE da Fundamentals fino a Cave e CCR avanzati, insieme a istruttori e percorsi TDI e IANTD selezionati.</p><a href="/it/training" class="pillar-link">Costruisci la tua formazione →</a></div>
      <div class="pillar-card reveal-left delay-3"><ul class="tag-list"><li>Rilievo</li><li>Scienza</li><li>Esplorazione</li></ul><h3>Progetti ed esplorazione</h3><p>Partecipa a progetti selezionati di esplorazione, rilievo e citizen science legati all'organizzazione non profit Phreatic A.p.S. La partecipazione è legata al singolo progetto e separata dalla normale prenotazione.</p><a href="/it/exploration" class="pillar-link">Unisciti ai progetti attivi →</a></div>
      <div class="pillar-card reveal-right delay-4"><ul class="tag-list"><li>Stazione gas certificata TÜV</li><li>Supporto barche e gommoni</li><li>Centro SUEX</li></ul><h3>Strutture e logistica</h3><p>Ricariche gas, barche, aule, DPV e noleggio attrezzatura. Un'infrastruttura che toglie ogni attrito alle immersioni impegnative.</p><a href="/it/about#the-facility" class="pillar-link">Scopri la struttura →</a></div>
    </div>
  </div>
</section>

<!-- Hidden: <div class="quote-divider"><p class="brand-line">For divers who know that good dives start before entering the water.</p></div> -->

<!-- ── The Base One Experience ──────────────────────────────── -->
<section class="section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Non solo immersioni</p>
      <h2>L'esperienza Base One</h2>
      <p class="lead">Lunghe giornate in acqua, belle persone in superficie e un posto che ti resta dentro. Ecco come ci si sente a immergersi con Base One.</p>
    </div>
    <GalleryGrid images={experienceShots} columns={3} />
  </div>
</section>

<PhotoGallery />

<TrailerSection eyebrow="In acqua" heading="Momenti dal profondo" />

<!-- Hidden: 4 vertical reels (to be placed elsewhere)
<VideoReel eyebrow="In the Water" heading="Moments from Below" />
-->

<!-- ── Not Diving? Topside activities ───────────────────────── -->
<!-- Hidden: Not Diving section
<section class="section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Not Diving?</p>
      <h2>Plenty to Do Above the Surface</h2>
      <p class="lead">Travelling with non-divers, or taking a day off? Cala Gonone is one of Europe's great outdoor playgrounds, with kayaking, climbing, hiking, and snorkelling right on your doorstep.</p>
    </div>
    <GalleryGrid images={topsideShots} columns={4} />
    <div class="text-center mt-lg scale-reveal">
      <a href="/cala-gonone" class="btn btn-outline btn-large">Explore the Area →</a>
    </div>
  </div>
</section>
-->

<!-- Hidden: The Environment section
<section class="section section-dark">
  <div class="container-narrow">
    <p class="section-label reveal-left">The Environment</p>
    <h2 class="reveal-left delay-1">The Place That Raises Your Game</h2>
    <ul class="dot-list mt-md">
      <li class="reveal-left delay-1">Crystal clear and warm water conditions</li>
      <li class="reveal-right delay-2">Shallow and deeper caves ideal for training and long exposures</li>
      <li class="reveal-left delay-3">A community where standards are high because everyone holds them</li>
      <li class="reveal-right delay-4">Infrastructure that handles the logistics so you focus on the diving</li>
    </ul>
  </div>
</section>
-->

<!-- Hidden: video divider (full-bleed poster image above FAQ)
<div class="video-divider scale-reveal">
  <video class="video-divider-media" poster="/images/divider-cave.jpg" muted loop playsinline autoplay preload="none"></video>
</div>
-->

<!-- ── FAQ ──────────────────────────────────────────────────── -->
<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Da sapere</p>
      <h2>Domande frequenti</h2>
    </div>
    <Faq items={faqs} />
  </div>
</section>

<section class="cta-final">
  <div class="cta-final-inner scale-reveal">
    <div class="cta-final-text">
      <p class="eyebrow teal-light">Inizia a pianificare</p>
      <h2>Cosa vuoi fare<br>adesso?</h2>
      <p class="lead">Dicci cosa vuoi fare: formazione, immersioni in grotta, esplorazione o tutto insieme.</p>
      <div class="cta-buttons">
        <a href="/it/training#schedule" class="btn btn-teal btn-large">Prenota ora</a>
        <a href="/it/plan#contact" class="btn btn-ghost btn-large">Contattaci</a>
        <a href="/it/exploration" class="btn btn-ghost btn-large">Unisciti a un progetto</a>
      </div>
    </div>
    <!-- Hidden: stats
    <div class="cta-final-stats">
      <div class="cta-stat">
        <span class="cta-stat-num">100</span>
        <span class="cta-stat-label">Access to 100+ km of cave systems</span>
      </div>
      <div class="cta-stat-sep"></div>
      <div class="cta-stat">
        <span class="cta-stat-num">GUE</span>
        <span class="cta-stat-label">Premium Dive Center</span>
      </div>
      <div class="cta-stat-sep"></div>
      <div class="cta-stat">
        <span class="cta-stat-num">Active</span>
        <span class="cta-stat-label">Active by conditions and demand</span>
      </div>
    </div>
    -->
  </div>
</section>

<style>
  /* Full-bleed video divider */
  .video-divider {
    width: 100vw;
    margin-left: calc(50% - 50vw);
    height: clamp(320px, 55vh, 600px);
    overflow: hidden;
    background: #04121b;
  }
  .video-divider-media { width: 100%; height: 100%; object-fit: cover; display: block; }

  .mt-lg { margin-top: 2rem; }
</style>
