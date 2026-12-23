<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import CtaBlock from '$lib/components/CtaBlock.svelte';
  import GalleryGrid from '$lib/components/GalleryGrid.svelte';
  import SocialFollow from '$lib/components/SocialFollow.svelte';

  const bueMarinoDryShots = [
    { src: '/images/exploration/bue-marino-dry-1.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-2.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-3.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-4.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-5.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-6.jpg', alt: 'Bue Marino dry section' },
    { src: '/images/exploration/bue-marino-dry-7.jpg', alt: 'Bue Marino dry section' },
  ];

  const utopiaShots = [
    { src: '/images/exploration/utopia-1.jpg', alt: 'Utopia cave system' },
    { src: '/images/exploration/utopia-2.jpg', alt: 'Utopia cave system' },
    { src: '/images/exploration/utopia-3.jpg', alt: 'Utopia cave system' },
    { src: '/images/exploration/utopia-4.jpg', alt: 'Utopia cave system' },
    { src: '/images/exploration/utopia-5.jpg', alt: 'Utopia cave system' },
  ];

  // ── Phreatic - images from phreatic.org (saved locally), one CTA under each ──
  const phreaticCards = [
    { src: '/images/phreatic/join-project.jpg', alt: 'Rebreather diver collecting samples in a flooded cave', label: 'Join a Project', href: 'https://www.phreatic.org/', external: true },
    { src: '/images/phreatic/donate.jpg', alt: 'Divers checking rebreather gear inside a support vehicle', label: 'Help by Donating', href: 'https://www.phreatic.org/', external: true },
    { src: '/images/phreatic/report.jpg', alt: 'Survey equipment and cylinders laid out on a rock', label: 'Download Annual Report ↓', href: 'https://www.phreatic.org/report/Phreatic-2024-Annual-Report.pdf', external: true },
  ];

  // ── Exploration gallery ──
  const explorationShots = [
    { src: '/images-exploration/exp-11.jpg', alt: 'Diver in a narrow cave passage reading a waterproof book' },
    { src: '/images-exploration/exp-2.jpg', alt: 'Two divers at a spring pool with their sidemount cylinders' },
    { src: '/images-exploration/exp-4.jpg', alt: 'Aerial view of dive gear laid out on the rocks beside a clear spring' },
    { src: '/images-exploration/exp-3.jpg', alt: 'Survey divers recording notes on a slate inside a cave' },
    { src: '/images-exploration/exp-5.jpg', alt: 'Hands operating an underwater survey tablet by the water' },
    { src: '/images-exploration/exp-6.jpg', alt: 'Diver holding the Explorers Club flag in front of cave formations' },
    { src: '/images-exploration/exp-12.jpg', alt: 'Diver with a light descending between mossy rock walls below a sunlit opening' },
    { src: '/images-exploration/exp-8.jpg', alt: 'Explorer standing beside a turquoise pool in a decorated cave' },
    { src: '/images-exploration/exp-9.jpg', alt: 'Divers with scooters and lights in a cave passage' },
    // hidden: { src: '/images-exploration/exp-1.jpg', alt: 'Hand filling in a cave survey sheet on a dive slate' },
    // hidden: { src: '/images-exploration/exp-10.jpg', alt: 'Diver at the water edge with a survey slate, a colleague pointing' },
  ];
</script>

<svelte:head><title>Exploration - Base One</title>
  <meta property="og:title" content="Exploration - Base One">
  <meta property="og:description" content="Cave survey, DPV operations, and the Phreatic citizen-science programme. Pushing the boundaries of what is known beneath Sardinia.">
  <meta name="description" content="Cave survey, DPV operations, and the Phreatic citizen-science programme. Pushing the boundaries of what is known beneath Sardinia.">
</svelte:head>

<PageHero
  image="/images/hero-exploration-new.jpg"
  credit="Alice Bennett / Phreatic"
  eyebrow="Exploration & Projects"
  heading="Because Not Everything<br>Has Been Found Yet"
  sub="A place where dives can still contribute to discovery, science, and a deeper understanding of the underground world."
/>

<section class="section">
  <div class="container-narrow">
    <p class="section-label reveal-left">The Mindset</p>
    <h2 class="reveal-left delay-1">Exploration isn’t measured in distance. It’s a mindset.</h2>
    <p class="lead mt-sm reveal-left delay-2">It means staying curious, documenting carefully, working well as a team, and approaching the unknown with both ambition and restraint. At Base One, that mindset shapes everything we do, in training and beyond.</p>
    <ul class="check-list mindset-list mt-md">
      <li class="reveal-left delay-1">Ongoing cave survey and cartography projects</li>
      <li class="reveal-right delay-2">Home of Phreatic A.p.S, our non-profit exploration organisation</li>
      <li class="reveal-left delay-3">Scientific diving support and documentation</li>
      <li class="reveal-right delay-4">Collaboration with international exploration teams</li>
    </ul>
  </div>
</section>

<!-- Hidden: quote divider
<div class="quote-divider"><p class="brand-line">Come for the caves. Leave with more.</p></div>
-->

<section class="section section-alt">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Where Exploration Happens</p>
      <h2>Projects Beyond the Classroom</h2>
    </div>
    <div class="feature-cards">
      <div class="feature-card reveal-left delay-1">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/compass.svg" alt="" /></div>
        <h3>Cave Mapping &amp; GIS</h3>
        <p>Systematic surveys of cave passages using line surveys and 3D scanning, steadily expanding what we know about the cave systems of the Gulf of Orosei.</p>
      </div>
      <div class="feature-card reveal-right delay-2">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/phreatic.png" alt="" /></div>
        <h3>Phreatic A.p.S</h3>
        <p>A not-for-profit organisation bringing cave divers, explorers and scientists together to study, document and protect underwater caves, groundwater and fragile coastal environments.</p>
      </div>
      <div class="feature-card reveal-left delay-3">
        <div class="feature-icon"><img loading="lazy" decoding="async" src="/images/icons/dpv.svg" alt="" /></div>
        <h3>Technology</h3>
        <p>SUEX DPVs combined with acoustic navigation, underwater positioning and environmental sensing, extending exploration range and keeping divers safe in long, complex cave systems.</p>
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
      <p class="section-label">Citizen Science &amp; Community</p>
      <h2>Phreatic Organization</h2>
      <p class="lead">Base One is the operational home of Phreatic A.p.S - a non-profit organisation exploring and protecting the flooded caves and groundwater of Sardinia. Volunteer divers contribute to cave survey, 3D mapping, sediment or biology sampling, and conservation. Your dives become real data.</p>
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
      eyebrow="Follow Phreatic"
      title="Be part of the story, before you dive it"
      text="Survey updates, new discoveries and behind-the-scenes moments from the flooded caves of Sardinia. Follow Phreatic and see where exploration is heading next."
      links={[
        { label: 'Follow on Instagram', href: 'https://www.instagram.com/phreatic_organization/', icon: 'instagram' },
        { label: 'Follow on Facebook', href: 'https://www.facebook.com/phreatic.org', icon: 'facebook' }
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
  heading="Be Part of the Discovery"
  text="Join an established project or discuss a carefully developed initiative. Base One supports serious exploration grounded in preparation, collaboration, and responsible practice."
  primaryLabel="Join a Project"
  secondaryLabel="Learn More"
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
