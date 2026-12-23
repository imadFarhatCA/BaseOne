<script>
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import '../app.css';
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { langOf, switchPath } from '$lib/i18n.js';

  const SITE = 'https://www.baseone.it';
  // Cookieless analytics: paste the Cloudflare Web Analytics token here when the account exists.
  const CF_ANALYTICS_TOKEN = '';
  const ldJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    name: 'Base One Sardinia',
    description: 'Technical dive center in Cala Gonone, Sardinia: cave diving, GUE training, DPV operations and underwater exploration.',
    url: SITE + '/',
    logo: SITE + '/images/logo.png',
    image: SITE + '/images/og-image.jpg',
    telephone: '+39 340 343 0380',
    email: 'info@baseone.it',
    vatID: 'IT05053300264',
    address: { '@type': 'PostalAddress', streetAddress: 'Viale Colombo 15', addressLocality: 'Cala Gonone (Dorgali)', postalCode: '08022', addressRegion: 'NU', addressCountry: 'IT' },
    sameAs: ['https://www.facebook.com/Base1Sardinia', 'https://www.instagram.com/base1_sardinia']
  }).replace(/</g, '\\u003c');
  const norm = (p) => (p === '/' || p === '' ? '/' : p.replace(/\/$/, ''));
  const lang = $derived(langOf(page.url.pathname));
  const canonical = $derived(SITE + norm(page.url.pathname));
  const altUrl = $derived(SITE + norm(switchPath(page.url.pathname)));
  const enUrl = $derived(lang === 'en' ? canonical : altUrl);
  const itUrl = $derived(lang === 'it' ? canonical : altUrl);

  const sel = '.reveal,.reveal-left,.reveal-right,.reveal-up,.scale-reveal,.blur-reveal,.schedule-table tbody tr';

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(sel).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('visible');
      else observer.observe(el);
    });
  }

  onMount(() => {
    initReveal();

    // Parallax (desktop only, set once)
    if (!matchMedia('(max-width:768px)').matches) {
      window.addEventListener('scroll', () => {
        document.querySelectorAll('.image-divider').forEach(d => {
          const r = d.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0)
            d.style.backgroundPositionY = `calc(50% + ${(r.top - window.innerHeight/2) * 0.15}px)`;
        });
      }, { passive: true });
    }
  });

  afterNavigate(() => {
    initReveal();
  });
</script>

<svelte:head>
  <meta name="robots" content="index, follow">
  <meta property="og:site_name" content="Base One">
  <meta property="og:type" content="website">
  <link rel="canonical" href={canonical}>
  <link rel="alternate" hreflang="en" href={enUrl}>
  <link rel="alternate" hreflang="it" href={itUrl}>
  <link rel="alternate" hreflang="x-default" href={enUrl}>
  <meta property="og:locale" content={lang === 'it' ? 'it_IT' : 'en_US'}>
  <meta property="og:url" content={canonical}>
  <meta property="og:image" content="https://www.baseone.it/images/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://www.baseone.it/images/og-image.jpg">
  {@html `<script type="application/ld+json">${ldJson}<\/script>`}
  {#if CF_ANALYTICS_TOKEN}
    <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })}></script>
  {/if}
</svelte:head>

<Nav />
<slot />
<Footer />
