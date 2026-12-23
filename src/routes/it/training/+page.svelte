<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import CtaBlock from '$lib/components/CtaBlock.svelte';
  import CourseCalendar from '$lib/components/CourseCalendar.svelte';
  import GalleryGrid from '$lib/components/GalleryGrid.svelte';
  import { onMount } from 'svelte';
  import { courses as snapshotCourses, mergeCourses } from '$lib/data/courses.js';

  // Build-time snapshot first, then replaced by the live GUE schedule (Cala Gonone / Nuoro only).
  let courses = snapshotCourses;
  onMount(async () => {
    try {
      const r = await fetch('/api/gue-classes');
      if (!r.ok) return;
      const { classes } = await r.json();
      if (Array.isArray(classes) && classes.length) courses = mergeCourses(classes);
    } catch {}
  });

  const trainingShots = [
    { src: '/images-training/P1010113.jpg', alt: 'Corso di formazione a Base One' },
    { src: '/images-training/_DSC0006.jpg', alt: 'Istruttore durante una lezione di teoria in aula' },
    { src: '/images-training/_DSC0050.jpg', alt: 'Allievi sulla barca diretti al sito di immersione' },
    { src: '/images-training/IMG_3435.jpg', alt: 'Subacquei in muta stagna al briefing sulla spiaggia accanto alle loro attrezzature' },
    // hidden: { src: '/images-training/_DSC0074.jpg', alt: 'Dive team pre-dive briefing on the boat' },
    { src: '/images-training/IMG_2377.jpg', alt: 'Istruttore che spiega i controlli delle bombole agli allievi' },
    { src: '/images-training/P1010033.jpg', alt: 'Istruttore che regola l\'imbrago di una configurazione backmount Halcyon' },
  ];

  const reasons = [
    { t: 'Ambienti di grotta europei eccezionali', d: 'Acqua limpida, condizioni stabili e passaggi vari fanno dei sistemi di grotte della Sardegna un’aula ideale, dalle prime immersioni in grotta alla navigazione complessa.' },
    { t: 'Standard elevati, vissuti ogni giorno', d: 'Ogni immersione, briefing e debriefing segue gli stessi standard rigorosi. Qui i dettagli contano e si avanza solo dimostrando di saper fare.' },
    { t: 'Una forte presenza GUE', d: 'Il curriculum GUE completo, da Fundamentals ai corsi avanzati di Cave, CCR e formazione istruttori, tenuto da istruttori che applicano questi standard nelle proprie immersioni.' },
    { t: 'Legati alle operazioni reali', d: 'I corsi si svolgono accanto ad attività di esplorazione e progetti in corso, così vedi come ogni abilità viene usata al di là dell’immersione di training.' },
    { t: 'Piccoli gruppi', d: 'Numeri ridotti significano più tempo in acqua, più feedback individuale e un ritmo dettato dai tuoi progressi, non dal programma.' },
    { t: 'Logistica completa in loco', d: 'Ricariche di gas, barche, aule e attrezzatura sono tutte sul posto, così le tue energie vanno nell’imparare e nell’immergerti, non nella logistica.' },
  ];
</script>

<svelte:head><title>Corsi - Base One</title>
  <meta property="og:title" content="Corsi - Base One">
  <meta property="og:description" content="Corsi GUE e tecnici in Sardegna: da Fundamentals ai corsi avanzati di cave diver e rebreather a circuito chiuso (CCR). Calendario corsi a Base One.">
  <meta name="description" content="Corsi GUE e tecnici in Sardegna: da Fundamentals ai corsi avanzati di cave diver e rebreather a circuito chiuso (CCR). Calendario corsi a Base One.">
</svelte:head>

<!-- ── Hero ─────────────────────────────────────────────────── -->
<PageHero
  image="/images/hero-training-new.jpg"
  position="50% 22%"
  eyebrow="Formazione e didattica"
  heading="Una formazione che<br>ti resta dentro"
  sub="Non solo corsi. Non solo brevetti. Una crescita vera, in un posto dove gli standard elevati si vivono ogni giorno."
/>

<!-- ── Training Philosophy ──────────────────────────────────── -->
<section class="section section-alt">
  <div class="container-narrow">
    <p class="section-label reveal-left">Formazione di eccellenza</p>
    <h2 class="reveal-left delay-1">Una buona formazione costruisce abilità su cui puoi contare quando serve.</h2>
    <p class="lead mt-md reveal-left delay-2">Base One non è costruita sulla formazione di massa. Siamo soprattutto un polo orientato a GUE, ma accogliamo istruttori selezionati di alto livello di altre agenzie che condividono i nostri standard di preparazione, logistica, sicurezza e crescita reale degli allievi.</p>
  </div>
</section>

<!-- ── Why Train Here ───────────────────────────────────────── -->
<section class="section">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Il nostro approccio</p>
      <h2>Perché fare i corsi qui</h2>
      <p class="lead">Si impara in un ambiente plasmato da operazioni reali, grande esperienza e standard elevati.</p>
    </div>
    <div class="feature-cards">
      {#each reasons as r, i}
        <div class="feature-card reveal-up delay-{(i % 3) + 1}">
          <h3>{r.t}</h3>
          <p>{r.d}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Hidden: quote divider
<div class="quote-divider"><p class="brand-line">For people who know that good diving is never accidental.</p></div>
-->

<!-- ── Training Gallery ─────────────────────────────────────── -->
<section class="section section-alt">
  <div class="container">
    <GalleryGrid images={trainingShots} columns={3} />
  </div>
</section>

<!-- ── Course Calendar (color-coded, click for details + enquiry) ── -->
<section class="section" id="schedule">
  <div class="container">
    <div class="section-header blur-reveal">
      <p class="section-label">Calendario corsi</p>
      <h2>I corsi in programma a Base One</h2>
      <p class="lead">I corsi GUE si prenotano su GUE.com; altre opzioni di formazione si possono concordare direttamente con Base One.</p>
    </div>
    <CourseCalendar {courses} />
    <div class="text-center mt-lg scale-reveal">
      <a href="https://www.gue.com/diver-training/gue-class-schedule" target="_blank" class="btn btn-outline btn-large">Vedi il calendario GUE completo →</a>
    </div>
  </div>
</section>

<div class="image-divider scale-reveal" style="background-image:url('/images/divider-training.jpg')"></div>

<CtaBlock
  heading="Inizia il tuo percorso"
  text="Che sia il tuo primo vero passo formativo o il programma più avanzato di Cave, CCR o tecnico, l’ambiente di qui plasmerà il modo in cui cresci."
  primaryLabel="Chiedi dei corsi"
  secondaryLabel="Contattaci"
/>
