<script>
  import { page } from '$app/stores';
  import { langOf, href as h } from '$lib/i18n.js';
  $: lang = langOf($page.url.pathname);
  // Self-contained trailer block - drop <TrailerSection /> on any page.
  import GrowVideo from './GrowVideo.svelte';
  export let eyebrow = undefined;
  export let heading = undefined;
  export let text = '';
  $: eb = eyebrow === undefined ? (lang === 'it' ? 'In acqua' : 'In the Water') : eyebrow;
  $: hd = heading === undefined ? (lang === 'it' ? 'Momenti dal profondo' : 'Moments from Below') : heading;
</script>

<section class="section section-dark trailer">
  <div class="container-narrow trailer-head">
    {#if eb}<p class="section-label reveal-up">{eb}</p>{/if}
    {#if hd}<h2 class="reveal-up delay-1">{hd}</h2>{/if}
    {#if text}<p class="lead mt-sm reveal-up delay-2">{text}</p>{/if}
  </div>
  <GrowVideo src="/videos/trailer.mp4" poster="/videos/trailer.jpg" />
</section>

<style>
  .trailer { padding-bottom: clamp(3rem, 8vw, 6rem); overflow: hidden; }
  .trailer-head { text-align: center; }
</style>
