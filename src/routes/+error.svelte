<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Error'} - Base One</title>
  <meta name="robots" content="noindex">
</svelte:head>

<section class="section" style="min-height:60vh;display:flex;align-items:center">
  <div class="container-narrow" style="text-align:center">
    <p class="section-label">{page.status}</p>
    <h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
    <p class="lead">The page you are looking for does not exist or has moved.</p>
    <p><a class="btn btn-teal" href="/">Back to Base One</a></p>
  </div>
</section>
