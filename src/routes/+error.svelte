<script>
  import { page } from '$app/state';
  import { langOf, href as h } from '$lib/i18n.js';
  const lang = $derived(langOf(page.url.pathname));
  const it = $derived(lang === 'it');
</script>

<svelte:head>
  <title>{page.status === 404 ? (it ? 'Pagina non trovata' : 'Page not found') : (it ? 'Errore' : 'Error')} - Base One</title>
  <meta name="robots" content="noindex">
</svelte:head>

<section class="section" style="min-height:60vh;display:flex;align-items:center">
  <div class="container-narrow" style="text-align:center">
    <p class="section-label">{page.status}</p>
    <h1>{page.status === 404 ? (it ? 'Pagina non trovata' : 'Page not found') : (it ? 'Qualcosa è andato storto' : 'Something went wrong')}</h1>
    <p class="lead">{it ? 'La pagina che stai cercando non esiste o è stata spostata.' : 'The page you are looking for does not exist or has moved.'}</p>
    <p><a class="btn btn-teal" href={h(lang, '/')}>{it ? 'Torna a Base One' : 'Back to Base One'}</a></p>
  </div>
</section>
