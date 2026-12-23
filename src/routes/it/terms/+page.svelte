<script>
  import PageHero from '$lib/components/PageHero.svelte';
</script>

<svelte:head>
  <title>Termini e condizioni - Base One</title>
  <meta name="description" content="Termini di prenotazione, cancellazione e responsabilità di Base One Sardegna.">
  <meta name="robots" content="noindex">
</svelte:head>

<PageHero
  image="/images/hero-about.jpg"
  eyebrow="Base One Sardegna"
  heading="Termini &amp; Condizioni"
  sub="Termini di prenotazione, cancellazione e condizioni generali per i servizi di immersione di Base One."
/>

<section class="section">
  <div class="container-narrow">
    <p class="section-label">In arrivo</p>
    <h2>I termini completi sono in fase di definizione.</h2>
    <p class="lead mt-sm">Per qualsiasi domanda sui termini di prenotazione, sulla politica di cancellazione o sulla responsabilità, scrivici a <a href="mailto:info@baseone.it">info@baseone.it</a>.</p>
    <p class="lead mt-sm">Nel frattempo, i punti principali:</p>
    <ul class="check-list terms-list mt-md">
      <li>Le cancellazioni effettuate meno di 12 ore prima di un'immersione vengono addebitate al 100%.</li>
      <li>Le mancate presentazioni vengono addebitate per intero.</li>
      <li>Tutti i subacquei devono compilare la Liberatoria di responsabilità prima della prima immersione.</li>
      <li>Base One si riserva il diritto di annullare le immersioni per motivi di sicurezza o meteorologici, con rimborso completo o riprogrammazione.</li>
    </ul>
    <div class="mt-md">
      <a href="/it/liability-release" class="btn btn-teal">Vai alla Liberatoria →</a>
    </div>
  </div>
</section>

<style>
  /* Bullets use the same font, size and colour as the paragraphs above them */
  .terms-list li { font-size: clamp(1.05rem, 2vw, 1.2rem); line-height: 1.7; color: var(--text-muted); }
</style>
