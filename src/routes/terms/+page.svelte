<script>
  import PageHero from '$lib/components/PageHero.svelte';
</script>

<svelte:head>
  <title>Terms & Conditions - Base One</title>
  <meta name="description" content="Booking, cancellation and liability terms for Base One Sardinia.">
  <meta name="robots" content="noindex">
</svelte:head>

<PageHero
  image="/images/hero-about.jpg"
  eyebrow="Base One Sardinia"
  heading="Terms &amp; Conditions"
  sub="Booking, cancellation, and general terms for diving services at Base One."
/>

<section class="section">
  <div class="container-narrow">
    <p class="section-label">Coming Soon</p>
    <h2>Full terms are being finalised.</h2>
    <p class="lead mt-sm">Please contact us directly at <a href="mailto:info@baseone.it">info@baseone.it</a> for any questions about our booking terms, cancellation policy, or liability.</p>
    <p class="lead mt-sm">Key points in the meantime:</p>
    <ul class="check-list terms-list mt-md">
      <li>Cancellations less than 12 hours before a dive are charged at 100%.</li>
      <li>No-shows are charged in full.</li>
      <li>All divers must complete a Liability Release before their first dive.</li>
      <li>Base One reserves the right to cancel dives for safety or weather reasons with a full refund or reschedule.</li>
    </ul>
    <div class="mt-md">
      <a href="/liability-release" class="btn btn-teal">View Liability Release →</a>
    </div>
  </div>
</section>

<style>
  /* Bullets use the same font, size and colour as the paragraphs above them */
  .terms-list li { font-size: clamp(1.05rem, 2vw, 1.2rem); line-height: 1.7; color: var(--text-muted); }
</style>
