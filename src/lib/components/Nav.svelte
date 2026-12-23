<script>
  import { page } from '$app/stores';
  import { langOf, href as h, switchPath, UI } from '$lib/i18n.js';
  $: lang = langOf($page.url.pathname);
  $: T = UI[lang].nav;
  $: other = switchPath($page.url.pathname);
  let open = false;
  let scrolled = false;

  // Home removed from nav - reachable via the logo. Dropped items kept here, commented, for later cleanup.
  $: links = [
    { href: h(lang, '/diving'),      label: T.diving },
    { href: h(lang, '/training'),    label: T.training },
    { href: h(lang, '/about'),       label: T.facility },
    { href: h(lang, '/cala-gonone'), label: T.area },
    { href: h(lang, '/exploration'), label: T.exploration },
  ];

  function closeMenu() { open = false; }
  function toggleMenu() { open = !open; }
</script>

<svelte:window on:scroll={() => scrolled = window.scrollY > 60} />

<nav class="nav" class:scrolled id="nav">
  <div class="nav-inner">
    <a href={h(lang, '/')} class="nav-logo"><img src="/images/logo.png" alt="Base One" /></a>

    <ul class="nav-links">
      {#each links as l}
        <li>
          <a href={l.href} class:active={$page.url.pathname === l.href} aria-current={$page.url.pathname === l.href ? 'page' : undefined}>{l.label}</a>
        </li>
      {/each}
      <li>
        <a href={h(lang, '/plan')} class="nav-cta" class:active={$page.url.pathname === h(lang, '/plan')}>{T.plan}</a>
      </li>
      <li><a href={other} class="nav-lang" hreflang={lang === 'it' ? 'en' : 'it'} lang={lang === 'it' ? 'en' : 'it'} title={T.switchTitle} data-sveltekit-reload>{T.switchShort}</a></li>
    </ul>

  </div>
</nav>

<!-- Hamburger outside nav so z-index is independent of nav stacking context -->
<button class="hamburger" class:open aria-label={T.menu} on:click={toggleMenu}>
  <span></span>
  <span></span>
  <span></span>
</button>

<!-- Mobile overlay -->
<div class="mobile-overlay" class:open>
  <ul class="overlay-links">
    {#each links as l}
      <li>
        <a href={l.href} class:active={$page.url.pathname === l.href} on:click={closeMenu}>{l.label}</a>
      </li>
    {/each}
    <li>
      <a href={h(lang, '/plan')} class="overlay-cta" on:click={closeMenu}>{T.plan}</a>
    </li>
    <li><a href={other} class="overlay-lang" hreflang={lang === 'it' ? 'en' : 'it'} data-sveltekit-reload>{T.switchLabel}</a></li>
  </ul>

  <div class="overlay-footer">
    <div class="overlay-social">
      <a href="https://www.instagram.com/base1_sardinia" target="_blank" aria-label="Instagram">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
      <a href="https://www.facebook.com/Base1Sardinia" target="_blank" aria-label="Facebook">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
      </a>
      <a href="https://wa.me/393403430380" target="_blank" aria-label="WhatsApp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </div>
    <div class="overlay-contact">
      <a href="tel:+393403430380">+39 340 343 0380</a>
      <a href="mailto:info@baseone.it">info@baseone.it</a>
      <span>{lang === 'it' ? 'Viale Colombo 15, Cala Gonone, Sardegna' : 'Viale Colombo 15, Cala Gonone, Sardinia'}</span>
    </div>
  </div>
</div>
