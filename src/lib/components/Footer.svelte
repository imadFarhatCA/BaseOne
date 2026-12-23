<script>
  import { page } from '$app/stores';
  import { langOf, href as h, UI } from '$lib/i18n.js';
  $: lang = langOf($page.url.pathname);
  $: F = UI[lang].footer;
  $: N = UI[lang].nav;
</script>

<footer class="footer">
  <div class="footer-inner">
    <div>
      <div class="footer-brand">BASE<span>ONE</span></div>
      <p>{F.tagline}</p>
      <p style="margin-top:1rem;">{F.partOf} <strong>AION Group</strong></p>
    </div>
    <div>
      <h4>{F.explore}</h4>
      <ul class="footer-links">
        <li><a href={h(lang, '/diving')}>{N.diving}</a></li>
        <li><a href={h(lang, '/training')}>{N.training}</a></li>
        <li><a href={h(lang, '/about')}>{N.facility}</a></li>
        <li><a href={h(lang, '/cala-gonone')}>{N.area}</a></li>
        <li><a href={h(lang, '/exploration')}>{N.exploration}</a></li>
      </ul>
    </div>
    <div>
      <h4>{F.plan}</h4>
      <ul class="footer-links">
        <li><a href={h(lang, '/plan')}>{N.plan}</a></li>
        <li><a href={h(lang, '/plan') + '#contact'}>{F.contact}</a></li>
        <li><a href="https://wa.me/393403430380" target="_blank">WhatsApp</a></li>
        <li><a href={h(lang, '/terms')}>{F.terms}</a></li>
      </ul>
      <a href={h(lang, '/liability-release')} class="footer-liability-cta">{F.liability}</a>
    </div>
    <div>
      <h4>{F.contact}</h4>
      <ul class="footer-links">
        <li><a href="mailto:info@baseone.it">info@baseone.it</a></li>
        <li><a href="tel:+393403430380">+39 340 343 0380</a></li>
        <li>{F.address1}</li>
        <li>{F.address2}</li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>&copy; 2026 Base One P.IVA 05053300264 {F.rights} - <a href={h(lang, '/privacy-policy')} class="footer-legal">{F.privacy}</a></span>
    <div class="footer-social">
      <a href="https://www.facebook.com/Base1Sardinia" target="_blank" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
      <a href="https://www.instagram.com/base1_sardinia" target="_blank" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
    </div>
  </div>
</footer>

<style>
  .footer-legal { color: inherit; text-decoration: underline; text-underline-offset: 2px; transition: color .2s; }
  .footer-legal:hover { color: #fff; }

  /* Liability Release CTA */
  .footer-liability-cta {
    display: inline-block;
    margin-top: 1rem;
    padding: .55rem 1.1rem;
    border: 1px solid rgba(255,255,255,.3);
    border-radius: 999px;
    font-size: .82rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
    transition: background .2s, border-color .2s;
  }
  .footer-liability-cta:hover { background: var(--teal); border-color: var(--teal); }
</style>
