<script>
  import ImageCarousel from './ImageCarousel.svelte';
  import { page } from '$app/stores';
  import { langOf } from '$lib/i18n.js';
  import { caves } from '$lib/data/caves.js';
  import { caves as cavesIt } from '$lib/data/caves.it.js';

  export let items = null;
  export let label = null;
  export let heading = null;
  export let lead = null;

  $: lang = langOf($page.url.pathname);
  $: it = lang === 'it';
  $: list = items ?? (it ? cavesIt : caves);
  $: labelText = label ?? (it ? 'I sistemi' : 'The Systems');
  $: headingText = heading ?? (it ? 'Grotte costiere' : 'Coastal Caves');
  $: leadText = lead ?? (it
    ? 'Ogni sistema di grotte è sorprendentemente diverso dal successivo, plasmato da una propria combinazione di aloclini, strati di acido solfidrico, speleotemi, livelli dei passaggi variabili e morfologie calcaree differenti.'
    : 'Each cave system is remarkably different from the next, shaped by its own combination of haloclines, hydrogen sulphide layers, speleothems, changing passage levels and varied limestone morphology.');

  let active = 0;
  let timelineWrap;
  let scrollTimer;

  function selectCave(i) { active = i; }

  function onTimelineScroll() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      if (!timelineWrap) return;
      const cardWidth = timelineWrap.scrollWidth / list.length;
      active = Math.max(0, Math.min(list.length - 1, Math.round(timelineWrap.scrollLeft / cardWidth)));
    }, 150);
  }
</script>

<section class="cave-selector">
  <div class="cave-selector-header container">
    <p class="section-label">{labelText}</p>
    <h2>{headingText}</h2>
    <p class="lead">{leadText}</p>
  </div>

  <div class="cave-timeline-wrap" bind:this={timelineWrap} on:scroll={onTimelineScroll}>
    <div class="cave-timeline">
      <div class="cave-timeline-line"></div>
      {#each list as cave, i}
        <button class="cave-milestone" class:active={active === i} on:click={() => selectCave(i)}>
          <div class="cave-bubble">
            <span class="cave-num">0{i + 1}</span>
            <span class="cave-label">{cave.name}</span>
          </div>
          <div class="cave-connector"></div>
          <div class="cave-bullet"></div>
        </button>
      {/each}
    </div>
  </div>

  {#key active}
    <div class="cave-panel">
      <div class="cave-panel-body container">
        <div class="cave-panel-text">
          <p class="cave-access">{list[active].access}</p>
          <h3 class="cave-title">{list[active].name}</h3>
          <p class="cave-desc">{list[active].description}</p>
          <div class="cave-tags">
            {#each list[active].tags as tag}
              <span class="cave-tag">{tag}</span>
            {/each}
          </div>
        </div>
      </div>
      <ImageCarousel images={list[active].images} alt={list[active].name} theme="dark" />
    </div>
  {/key}
</section>
