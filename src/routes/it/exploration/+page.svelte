<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import CtaBlock from '$lib/components/CtaBlock.svelte';
  import GalleryGrid from '$lib/components/GalleryGrid.svelte';
  import SocialFollow from '$lib/components/SocialFollow.svelte';

  const bueMarinoDryShots = [
    { src: '/images/exploration/bue-marino-dry-1.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-2.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-3.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-4.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-5.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-6.jpg', alt: 'Sezione asciutta del Bue Marino' },
    { src: '/images/exploration/bue-marino-dry-7.jpg', alt: 'Sezione asciutta del Bue Marino' },
  ];

  const utopiaShots = [
    { src: '/images/exploration/utopia-1.jpg', alt: 'Sistema di grotte di Utopia' },
    { src: '/images/exploration/utopia-2.jpg', alt: 'Sistema di grotte di Utopia' },
    { src: '/images/exploration/utopia-3.jpg', alt: 'Sistema di grotte di Utopia' },
    { src: '/images/exploration/utopia-4.jpg', alt: 'Sistema di grotte di Utopia' },
    { src: '/images/exploration/utopia-5.jpg', alt: 'Sistema di grotte di Utopia' },
  ];

  // ── Phreatic - images from phreatic.org (saved locally), one CTA under each ──
  const phreaticCards = [
    { src: '/images/phreatic/join-project.jpg', alt: 'Subacqueo con rebreather che raccoglie campioni in una grotta allagata', label: 'Unisciti a un progetto', href: 'https://www.phreatic.org/', external: true },
    { src: '/images/phreatic/donate.jpg', alt: 'Subacquei che controllano l\'attrezzatura rebreather dentro un mezzo di supporto', label: 'Aiutaci con una donazione', href: 'https://www.phreatic.org/', external: true },
    { src: '/images/phreatic/report.jpg', alt: 'Attrezzatura di rilievo e bombole appoggiate su una roccia', label: 'Scarica il rapporto annuale ↓', href: 'https://www.phreatic.org/report/Phreatic-2024-Annual-Report.pdf', external: true },
  ];

  // ── Exploration gallery ──
  const explorationShots = [
    { src: '/images-exploration/exp-11.jpg', alt: 'Subacqueo in uno stretto passaggio di grotta che legge un libro impermeabile' },
    { src: '/images-exploration/exp-2.jpg', alt: 'Due subacquei a una pozza sorgiva con le bombole sidemount' },
    { src: '/images-exploration/exp-4.jpg', alt: 'Vista dall\'alto dell\'attrezzatura da immersione sulle rocce accanto a una sorgente limpida' },
    { src: '/images-exploration/exp-3.jpg', alt: 'Subacquei del rilievo che annotano dati su una lavagnetta dentro una grotta' },
    { src: '/images-exploration/exp-5.jpg', alt: 'Mani che usano un tablet subacqueo per il rilievo a bordo acqua' },
    { src: '/images-exploration/exp-6.jpg', alt: 'Subacqueo con la bandiera dell\'Explorers Club davanti alle formazioni di una grotta' },
    { src: '/images-exploration/exp-12.jpg', alt: 'Subacqueo con una luce che scende tra pareti di roccia muschiose sotto un\'apertura illuminata dal sole' },
    { src: '/images-exploration/exp-8.jpg', alt: 'Esploratore accanto a una pozza turchese in una grotta decorata' },
    { src: '/images-exploration/exp-9.jpg', alt: 'Subacquei con scooter e luci in un passaggio di grotta' },
    // hidden: { src: '/images-exploration/exp-1.jpg', alt: 'Hand filling in a cave survey sheet on a dive slate' },
    // hidden: { src: '/images-exploration/exp-10.jpg', alt: 'Diver at the water edge with a survey slate, a colleague pointing' },
  ];
</script>

<svelte:head><title>Esplorazione e progetti in grotta - Base One</title>
  <meta property="og:title" content="Esplorazione e progetti in grotta - Base One">
  <meta property="og:description" content="Rilievo delle grotte, operazioni con DPV e il programma di scienza partecipata di Phreatic: esplorazione nel Golfo di Orosei e oltre i confini del noto sotto la Sardegna.">
  <meta name="description" content="Rilievo delle grotte, operazioni con DPV e il programma di scienza partecipata di Phreatic: esplorazione nel Golfo di Orosei e oltre i confini del noto sotto la Sardegna.">
</svelte:head>

<PageHero
  image="/images/hero-exploration-new.jpg"
  credit="Alice Bennett / Phreatic"
  eyebrow="Esplorazione e progetti"
  heading="Perché non tutto<br>è stato ancora scoperto"
  sub="Un luogo dove le immersioni possono ancora contribuire alla scoperta, alla scienza e a una comprensione più profonda del mondo sotterraneo."
/>

<section class="section">
  <div class="container-narrow">
    <p class="section-label reveal-left">La mentalità</p>
    <h2 class="reveal-left delay-1">L'esplorazione non si misura in distanza. È una mentalità.</h2>
    <p class="lead mt-sm reveal-left delay-2">Significa restare curiosi, documentare con cura, lavorare bene in squadra e affrontare l'ignoto con ambizione e misura. A Base One questa mentalità guida tutto ciò che facciamo, nella formazione e oltre.</p>
    <ul class="check-list mindset-list mt-md">
      <li class="reveal-left delay-1">Progetti in corso di rilievo e cartografia delle grotte</li>
      <li class="reveal-right delay-2">Sede di Phreatic A.p.S, la nostra organizzazione di esplorazione senza scopo di lucro</li>
      <li class="reveal-left delay-3">Supporto e documentazione per l'immersione scientifica</li>
      <li class="reveal-right delay-4">Collaborazione con team di esplorazione internazionali</li>
    </ul>
  </div>
</section>

<!-- Hidden: quote divider
<div class="quote-divider"><p class="brand-line">Come for the caves. Leave with more.</p></div>
-->

<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Dove avviene l'esplorazione</p>
      <h2>Progetti oltre l'aula</h2>
    </div>
    <div class="feature-cards">
      <div class="feature-card reveal-left delay-1">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/compass.svg" alt="" /></div>
        <h3>Mappatura delle grotte e GIS</h3>
        <p>Rilievi sistematici dei passaggi di grotta con topografia a filo e scansione 3D, per ampliare costantemente ciò che sappiamo sui sistemi di grotte del Golfo di Orosei.</p>
      </div>
      <div class="feature-card reveal-right delay-2">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/phreatic.png" alt="" /></div>
        <h3>Phreatic A.p.S</h3>
        <p>Un'organizzazione senza scopo di lucro che riunisce subacquei in grotta, esploratori e scienziati per studiare, documentare e proteggere le grotte sommerse, le acque sotterranee e i fragili ambienti costieri.</p>
      </div>
      <div class="feature-card reveal-left delay-3">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/dpv.svg" alt="" /></div>
        <h3>Tecnologia</h3>
        <p>DPV SUEX abbinati a navigazione acustica, posizionamento subacqueo e rilevamento ambientale, per estendere il raggio d'esplorazione e tutelare la sicurezza dei subacquei in sistemi di grotte lunghi e complessi.</p>
      </div>
    </div>
  </div>
</section>

<!-- ── Exploration gallery ───────────────────────────────────── -->
<section class="section">
  <div class="container">
    <GalleryGrid images={explorationShots} columns={3} />
  </div>
</section>

<!-- ── Phreatic ─────────────────────────────────────────────── -->
<section class="section section-alt phreatic-section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Scienza partecipata e comunità</p>
      <h2>Organizzazione Phreatic</h2>
      <p class="lead">Base One è la sede operativa di Phreatic A.p.S, un'organizzazione senza scopo di lucro che esplora e protegge le grotte allagate e le acque sotterranee della Sardegna. I subacquei volontari contribuiscono al rilievo delle grotte, alla mappatura 3D, al campionamento di sedimenti e organismi e alla conservazione. Le tue immersioni diventano dati reali.</p>
    </div>
    <div class="phreatic-cards">
      {#each phreaticCards as c, i}
        <div class="phreatic-card reveal-up delay-{i + 1}">
          <div class="phreatic-card-img"><img src={c.src} alt={c.alt} loading="lazy" /></div>
          <a href={c.href} target="_blank" rel="noopener" class="btn btn-teal phreatic-card-btn">{c.label}</a>
        </div>
      {/each}
    </div>
    <SocialFollow
      eyebrow="Segui Phreatic"
      title="Entra nella storia, prima ancora di immergerti"
      text="Aggiornamenti sui rilievi, nuove scoperte e momenti dietro le quinte dalle grotte allagate della Sardegna. Segui Phreatic e scopri dove andrà l'esplorazione."
      links={[
        { label: 'Seguici su Instagram', href: 'https://www.instagram.com/phreatic_organization/', icon: 'instagram' },
        { label: 'Seguici su Facebook', href: 'https://www.facebook.com/phreatic.org', icon: 'facebook' }
      ]}
    />
  </div>
</section>

<!-- Hidden: Bue Marino - Dry Section and Utopia galleries
<section class="section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Gallery</p>
      <h2>Bue Marino - Dry Section</h2>
    </div>
    <GalleryGrid images={bueMarinoDryShots} columns={3} />
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Gallery</p>
      <h2>Utopia</h2>
    </div>
    <GalleryGrid images={utopiaShots} columns={3} />
  </div>
</section>
-->

<div class="image-divider scale-reveal" style="background-image:url('/images/divider-exploration.jpg')"></div>

<CtaBlock
  heading="Partecipa alla scoperta"
  text="Unisciti a un progetto già avviato o proponi un'iniziativa sviluppata con cura. Base One sostiene un'esplorazione seria, fondata su preparazione, collaborazione e pratiche responsabili."
  primaryLabel="Unisciti a un progetto"
  primaryHref="/it/plan/"
  secondaryLabel="Scopri di più"
  secondaryHref="/it/plan/#contact"
/>

<style>
  /* Bullets match the lead paragraph above them */
  .mindset-list li { font-size: clamp(1.05rem, 2vw, 1.2rem); line-height: 1.7; color: var(--text-muted); }

  .phreatic-cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
  .phreatic-card { display: flex; flex-direction: column; gap: 1rem; }
  .phreatic-card-img {
    height: clamp(220px, 26vw, 300px);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: 0 8px 28px rgba(0,0,0,.12);
  }
  .phreatic-card-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
  .phreatic-card:hover .phreatic-card-img img { transform: scale(1.05); }
  .phreatic-card-btn { width: 100%; text-align: center; }
  @media (max-width: 760px) {
    .phreatic-cards { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }
  }
</style>
