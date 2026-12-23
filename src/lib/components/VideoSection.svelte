<script>
  import { page } from '$app/stores';
  import { langOf, href as h } from '$lib/i18n.js';
  $: lang = langOf($page.url.pathname);
  // Title + intro text over a video player. Pass a `src` later (mp4) or a `poster`.
  export let eyebrow = '';
  export let heading = '';
  export let text = '';
  export let src = '';                 // /videos/xxx.mp4 - supplied later
  export let poster = '/images/divider-cave.jpg';
  export let player = false;           // true: normal player with sound + controls (no autoplay/loop)
</script>

<section class="section videosec">
  <div class="container-narrow videosec-head">
    {#if eyebrow}<p class="section-label reveal-up">{eyebrow}</p>{/if}
    {#if heading}<h2 class="reveal-up delay-1">{heading}</h2>{/if}
    {#if text}<p class="lead mt-sm reveal-up delay-2">{text}</p>{/if}
  </div>
  <div class="videosec-frame scale-reveal">
    {#if src && player}
      <video controls playsinline {poster} preload="metadata">
        <source {src} type="video/mp4" />
      </video>
    {:else if src}
      <video muted loop autoplay playsinline {poster} preload="metadata">
        <source {src} type="video/mp4" />
      </video>
    {:else}
      <!-- Placeholder until the real video is provided -->
      <div class="videosec-placeholder" style="background-image:url('{poster}')">
        <span class="videosec-play" aria-hidden="true">▶</span>
        <p>{lang === 'it' ? 'Video in arrivo' : 'Video coming soon'}</p>
      </div>
    {/if}
  </div>
</section>

<style>
  .videosec-head { text-align: center; }
  /* Fixed frame: 75% of the screen width, centred, 16:9 - the video is never cropped */
  .videosec-frame {
    width: 75vw;
    margin: 2.5rem auto 0;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: #000;
    border-radius: var(--radius-lg, 12px);
  }
  .videosec-frame video { width: 100%; height: 100%; object-fit: contain; display: block; }
  .videosec-placeholder {
    width: 100%; height: 100%;
    background-size: cover; background-position: center;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: .75rem; color: #fff; position: relative;
  }
  .videosec-placeholder::after { content: ''; position: absolute; inset: 0; background: rgba(4,10,18,.45); }
  .videosec-play, .videosec-placeholder p { position: relative; z-index: 1; }
  .videosec-play {
    width: 74px; height: 74px; border-radius: 50%;
    background: rgba(255,255,255,.16); border: 2px solid #fff;
    display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
  }
  .videosec-placeholder p { font-size: .85rem; letter-spacing: .08em; text-transform: uppercase; opacity: .85; }
</style>
