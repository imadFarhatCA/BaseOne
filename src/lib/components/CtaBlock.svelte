<script>
  import { page } from '$app/stores';
  import { langOf, href as h } from '$lib/i18n.js';
  $: lang = langOf($page.url.pathname);
  export let heading;
  export let text = '';
  export let primaryLabel = undefined;
  export let primaryHref  = undefined;
  export let secondaryLabel = undefined;
  export let secondaryHref  = undefined;
  $: pLabel = primaryLabel === undefined ? (lang === 'it' ? 'Pianifica il viaggio' : 'Plan Your Trip') : primaryLabel;
  $: pHref = primaryHref === undefined ? h(lang, '/plan/') : primaryHref;
  $: sLabel = secondaryLabel === undefined ? (lang === 'it' ? 'Contattaci' : 'Get in Touch') : secondaryLabel;
  $: sHref = secondaryHref === undefined ? h(lang, '/plan/#contact') : secondaryHref;
</script>

<section class="section section-dark cta-block">
  <div class="container scale-reveal">
    <h2>{heading}</h2>
    {#if text}
      <p class="lead">{text}</p>
    {/if}
    <div class="cta-buttons">
      {#if pLabel}
        <a href={pHref}   class="btn btn-teal btn-large">{pLabel}</a>
      {/if}
      <a href={sHref} class="btn btn-ghost btn-large">{sLabel}</a>
    </div>
  </div>
</section>
