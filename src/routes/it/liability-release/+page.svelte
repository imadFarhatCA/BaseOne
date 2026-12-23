<!-- Italian legal wording: have it reviewed by a lawyer before relying on it -->
<script>
  import PageHero from '$lib/components/PageHero.svelte';
  import { onMount } from 'svelte';

  // ── Form state ──────────────────────────────────────────────
  let f = {
    name: '', residentOf: '', fiscalCode: '',
    country: '', town: '', zip: '', street: '', phone: '', email: '',
    issuedBy: '', level: '', certNumber: '', issuedOn: '',
    numDives: '', specialties: '',
    place: '', date: ''
  };

  // "I declare that" statements (each its own checkbox, as on the paper form)
  const declarations = [
    'Sono adeguatamente formato e aggiornato su tutte le tecniche di immersione, sulla sicurezza e sulle procedure di emergenza richieste da questo brevetto.',
    'Sono a conoscenza e comprendo i limiti di profondità del mio brevetto e tutte le regole, procedure, norme di condotta e di sicurezza applicabili prima, durante e dopo l\'immersione.',
    'Ho una formazione, una competenza e una sicurezza sufficienti per svolgere le attività subacquee a cui intendo partecipare presso il Diving Center.',
    'So utilizzare e mi sento a mio agio con tutte le attrezzature, i dispositivi essenziali e gli accessori di mia proprietà o forniti dal Diving Center o da terzi.',
    'Sono in buone condizioni fisiche, mediche e mentali per l\'immersione subacquea e dispongo di una visita e di un certificato di idoneità all\'immersione (Fit to Dive) recenti.',
    'Sono consapevole che determinate condizioni fisiche/patologiche, malattie o sostanze costituiscono controindicazioni all\'immersione subacquea, e di non soffrirne né di essere sotto l\'influenza di tali sostanze.',
    'Sono consapevole e accetto incondizionatamente i rischi inerenti all\'immersione subacquea, sapendo che possono causare lesioni gravi o persino la morte.'
  ];

  // "I declare and agree to the following" statements
  const agreements = [
    'Eseguire correttamente, durante ogni immersione presso/con il Diving Center, le tecniche subacquee per le quali sono stato formato, rispettando le norme di condotta, di sicurezza e le procedure di emergenza (sistema del compagno, assetto, consumo di gas, velocità di risalita, decompressione e risalite di emergenza).',
    'Rispettare le regole e le raccomandazioni del Diving Center e del suo personale riguardo all\'uso delle attrezzature e dei servizi forniti.',
    'Osservare e seguire le istruzioni, le disposizioni e le direttive impartite dai membri dello staff del Diving Center.',
    'Non superare mai i limiti di formazione del mio brevetto durante le immersioni condotte dal Diving Center, anche in presenza di compagni subacquei più esperti o con brevetti di livello superiore.'
  ];

  let declChecked = declarations.map(() => false);
  let agreeChecked = agreements.map(() => false);

  let isMinor = false;
  let guardian = { name: '', place: '', date: '' };

  let error = '';
  let done = false;
  let saving = false;

  // ── Signature pads ──────────────────────────────────────────
  let sigCanvas, guardianCanvas;
  let sigHasInk = false, guardianHasInk = false;

  function makePad(canvas, onInk) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      ctx.strokeStyle = '#111'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    }
    resize();
    let drawing = false, lx = 0, ly = 0;
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      const sx = canvas.clientWidth / r.width, sy = canvas.clientHeight / r.height;
      const p = e.touches ? e.touches[0] : e;
      return { x: (p.clientX - r.left) * sx, y: (p.clientY - r.top) * sy };
    };
    const start = (e) => { e.preventDefault(); drawing = true; const p = pos(e); lx = p.x; ly = p.y; onInk(); };
    const move = (e) => { if (!drawing) return; e.preventDefault(); const p = pos(e); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(p.x, p.y); ctx.stroke(); lx = p.x; ly = p.y; };
    const stop = () => drawing = false;
    canvas.addEventListener('mousedown', start); canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', stop); canvas.addEventListener('mouseleave', stop);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', stop);
    return { ctx, resize, clear: () => ctx.clearRect(0, 0, canvas.width, canvas.height) };
  }

  let sigPad, guardianPad;

  onMount(() => {
    // default place/date to today (reassign so bound inputs update)
    const today = new Date().toISOString().split('T')[0];
    f = { ...f, date: today };
    guardian = { ...guardian, date: today };
    sigPad = makePad(sigCanvas, () => sigHasInk = true);
  });

  // init guardian pad lazily when the section appears
  $: if (isMinor && guardianCanvas && !guardianPad) {
    requestAnimationFrame(() => { guardianPad = makePad(guardianCanvas, () => guardianHasInk = true); });
  }

  function clearSig() { sigPad?.clear(); sigHasInk = false; }
  function clearGuardian() { guardianPad?.clear(); guardianHasInk = false; }

  function captureCanvas(canvas) {
    const tmp = document.createElement('canvas');
    tmp.width = canvas.width; tmp.height = canvas.height;
    const c = tmp.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, tmp.width, tmp.height);
    c.drawImage(canvas, 0, 0);
    return tmp.toDataURL('image/jpeg', 0.92);
  }

  // ── Submit / generate PDF ───────────────────────────────────
  async function submit(e) {
    e.preventDefault();
    error = '';
    const miss = [];
    if (!f.name) miss.push('Nome e cognome');
    if (!f.email) miss.push('Email');
    if (!f.country) miss.push('Paese');
    if (!declChecked.every(Boolean)) miss.push('tutte le dichiarazioni');
    if (!agreeChecked.every(Boolean)) miss.push('tutti gli impegni');
    if (!sigHasInk) miss.push('la tua firma');
    if (isMinor && (!guardian.name || !guardianHasInk)) miss.push('nome e firma del genitore/tutore');
    if (miss.length) { error = `Completa i seguenti campi: ${miss.join(', ')}.`; return; }

    saving = true;
    try {
      const sigImg = captureCanvas(sigCanvas);
      const guardianImg = isMinor ? captureCanvas(guardianCanvas) : null;
      await buildPDF(sigImg, guardianImg);
      done = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      error = 'Impossibile generare il PDF. Riprova.';
    } finally {
      saving = false;
    }
  }

  async function buildPDF(sigImg, guardianImg) {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    const M = 18, PW = 210, PH = 297, CW = PW - 2 * M;
    let y = M;
    const newPage = () => { doc.addPage(); y = M; };
    const checkY = (n) => { if (y + n > PH - M) newPage(); };
    const txt = (t, x, w, lh, bold, size, r, g, b) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(r, g, b);
      const lines = doc.splitTextToSize(t, w); checkY(lines.length * lh + 2); doc.text(lines, x, y); y += lines.length * lh;
    };
    const gap = (n) => y += n || 5;
    const sectionHead = (label) => {
      checkY(14); doc.setFillColor(240, 240, 240); doc.roundedRect(M, y - 4, CW, 9, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(60, 60, 60); doc.text(label, M + 4, y + 1); y += 10;
    };
    const field = (label, value) => {
      checkY(8); doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(100, 100, 100); doc.text(label + ':', M, y);
      doc.setFont('helvetica', 'normal'); doc.setTextColor(30, 30, 30);
      const lines = doc.splitTextToSize(value || '-', CW - 52); doc.text(lines, M + 52, y); y += Math.max(lines.length * 4.5, 6);
    };
    const checkedItem = (t) => {
      checkY(9); doc.setFillColor(26, 140, 142); doc.rect(M, y - 2.6, 3, 3, 'F');
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(50, 50, 50);
      const lines = doc.splitTextToSize(t, CW - 6); checkY(lines.length * 4.5 + 2); doc.text(lines, M + 5, y); y += lines.length * 4.5 + 1.5;
    };

    // Header
    doc.setFillColor(17, 17, 17); doc.rect(0, 0, PW, 26, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(255, 255, 255); doc.text('BASE1 SARDINIA', M, 13);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(150, 150, 150);
    doc.text('Via C. Colombo 15, Cala Gonone, Dorgali 08022 (NU)  ·  www.baseone.it', M, 19);
    y = 34;

    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(17, 17, 17);
    const titleLines = doc.splitTextToSize('RICONOSCIMENTO DI FORMAZIONE, ESPERIENZA E IDONEITÀ ALLE ATTIVITÀ SUBACQUEE - DICHIARAZIONE DI CONSAPEVOLEZZA DEL RISCHIO E ASSUNZIONE DI OBBLIGHI', CW);
    doc.text(titleLines, PW / 2, y, { align: 'center' }); y += titleLines.length * 6 + 4;

    txt('Il sottoscritto intende utilizzare le strutture e i servizi offerti da Base1 Sardinia (il “Diving Center”) per svolgere attività subacquee. Sottoscrivendo il presente documento riconosco e accetto l\'importanza e le conseguenze delle dichiarazioni rese e degli obblighi assunti. Ai sensi degli artt. 46 e 47 del D.P.R. n. 445/2000, mi assumo ogni responsabilità in caso di dichiarazioni false o inesatte.', M, CW, 4.5, false, 8.5, 70, 70, 70);
    gap(6);

    sectionHead('SEZIONE A - DATI PERSONALI');
    field('Nome e cognome', f.name);
    field('Residente a', f.residentOf);
    field('Paese', f.country);
    field('Città', f.town);
    field('CAP / Codice postale', f.zip);
    field('Indirizzo', f.street);
    field('Telefono', f.phone);
    field('Email', f.email);
    field('Codice fiscale', f.fiscalCode);
    gap(4);

    sectionHead('SEZIONE B - BREVETTO ED ESPERIENZA');
    field('Rilasciato da', f.issuedBy);
    field('Livello del brevetto', f.level);
    field('Numero del brevetto', f.certNumber);
    field('Rilasciato il', f.issuedOn);
    field('Numero di immersioni', f.numDives ? `Non inferiore a ${f.numDives}` : '');
    field('Specialità / ambienti', f.specialties);
    gap(4);

    sectionHead('SEZIONE C - DICHIARO CHE');
    declarations.forEach(checkedItem);
    gap(4);

    sectionHead('SEZIONE D - DICHIARO E MI IMPEGNO A QUANTO SEGUE');
    agreements.forEach(checkedItem);
    gap(4);

    sectionHead('POLITICA DI CANCELLAZIONE E CODICE DI CONDOTTA');
    txt('Politica di cancellazione: le cancellazioni effettuate meno di 12 ore prima dell\'immersione programmata saranno addebitate al 100% del prezzo concordato. Le mancate presentazioni saranno addebitate per intero.', M, CW, 4.3, false, 8, 90, 90, 90);
    gap(2);
    txt('Codice di condotta e tutela ambientale: tutti i subacquei devono rispettare l\'ambiente marino e i fragili sistemi di grotte. Qualsiasi subacqueo che danneggi deliberatamente l\'ambiente, disturbi le formazioni o violi le norme di conservazione sarà escluso immediatamente da ulteriori attività subacquee, senza alcun rimborso.', M, CW, 4.3, false, 8, 90, 90, 90);
    gap(6);

    sectionHead('SEZIONE E - FIRMA');
    checkY(42); doc.addImage(sigImg, 'JPEG', M, y, 80, 30);
    doc.setDrawColor(200, 200, 200); doc.setLineWidth(0.25); doc.line(M, y + 30, M + 80, y + 30); y += 35;
    field('Nome in stampatello', f.name);
    field('Luogo e data', `${f.place || '-'}  ·  ${f.date}`);
    gap(4);

    if (isMinor) {
      sectionHead('SEZIONE F - CONSENSO DEL GENITORE / TUTORE LEGALE');
      txt('Firmo in qualità di genitore o tutore legale del partecipante minorenne sopra indicato, confermo che tutte le informazioni sono corrette e mi assumo la responsabilità della sua partecipazione.', M, CW, 4.5, false, 8.5, 80, 80, 80);
      gap(3);
      if (guardianImg) {
        checkY(42); doc.addImage(guardianImg, 'JPEG', M, y, 80, 30);
        doc.setDrawColor(200, 200, 200); doc.setLineWidth(0.25); doc.line(M, y + 30, M + 80, y + 30); y += 35;
      }
      field('Nome del genitore/tutore in stampatello', guardian.name);
      field('Luogo e data', `${guardian.place || '-'}  ·  ${guardian.date}`);
    }

    checkY(12); doc.setDrawColor(210, 210, 210); doc.line(M, y, PW - M, y); y += 5;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(170, 170, 170);
    doc.text(`Base1 Sardinia  ·  Compilato elettronicamente: ${new Date().toLocaleString('it-IT')}`, PW / 2, y, { align: 'center' });

    const safe = (f.name || 'diver').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    doc.save(`base1_liability_${safe}_${f.date}.pdf`);
  }
</script>

<svelte:head><title>Liberatoria di responsabilità - Base One</title>
  <meta name="description" content="Compila e firma online la liberatoria di responsabilità per le immersioni subacquee di Base One Sardegna, poi salvala in PDF.">
  <meta name="robots" content="noindex">
</svelte:head>

<PageHero
  image="/images/hero-about.jpg"
  eyebrow="Base One Sardegna"
  heading="Liberatoria di responsabilità"
  sub="Riconoscimento di formazione, esperienza e idoneità all'immersione subacquea. Compila, firma e salva una copia in PDF."
/>

<section class="section">
  <div class="container-narrow">
    {#if done}
      <div class="lr-success">
        <div class="lr-check">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#30d158" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2>Liberatoria completata</h2>
        <p>Il PDF firmato è stato scaricato. Portane una copia il giorno dell'immersione oppure inviala via email a <a href="mailto:info@baseone.it">info@baseone.it</a>.</p>
        <a href="/it" class="btn btn-teal btn-large">Torna al sito</a>
      </div>
    {:else}
      <form class="lr-form" on:submit={submit} novalidate>

        <!-- A - Personal -->
        <div class="lr-section">
          <h2><span class="lr-num">A</span> Dati personali</h2>
          <div class="lr-grid">
            <div class="lr-group lr-col-2"><label for="name">Nome e cognome *</label><input id="name" type="text" bind:value={f.name} /></div>
            <div class="lr-group"><label for="residentOf">Residente a</label><input id="residentOf" type="text" bind:value={f.residentOf} /></div>
            <div class="lr-group"><label for="fiscalCode">Codice fiscale</label><input id="fiscalCode" type="text" bind:value={f.fiscalCode} /></div>
            <div class="lr-group"><label for="country">Paese *</label><input id="country" type="text" bind:value={f.country} /></div>
            <div class="lr-group"><label for="town">Città</label><input id="town" type="text" bind:value={f.town} /></div>
            <div class="lr-group"><label for="zip">CAP / Codice postale</label><input id="zip" type="text" bind:value={f.zip} /></div>
            <div class="lr-group"><label for="street">Indirizzo e numero civico</label><input id="street" type="text" bind:value={f.street} /></div>
            <div class="lr-group"><label for="phone">Telefono</label><input id="phone" type="tel" bind:value={f.phone} /></div>
            <div class="lr-group"><label for="email">Email *</label><input id="email" type="email" bind:value={f.email} /></div>
          </div>
        </div>

        <!-- B - Certification -->
        <div class="lr-section">
          <h2><span class="lr-num">B</span> Brevetto ed esperienza</h2>
          <div class="lr-grid">
            <div class="lr-group"><label for="issuedBy">Rilasciato da</label><input id="issuedBy" type="text" placeholder="es. GUE, TDI, PADI" bind:value={f.issuedBy} /></div>
            <div class="lr-group"><label for="level">Livello / grado del brevetto</label><input id="level" type="text" bind:value={f.level} /></div>
            <div class="lr-group"><label for="certNumber">Numero del brevetto</label><input id="certNumber" type="text" bind:value={f.certNumber} /></div>
            <div class="lr-group"><label for="issuedOn">Rilasciato il</label><input id="issuedOn" type="date" bind:value={f.issuedOn} /></div>
            <div class="lr-group"><label for="numDives">Numero di immersioni (non inferiore a)</label><input id="numDives" type="number" min="0" bind:value={f.numDives} /></div>
            <div class="lr-group lr-col-2"><label for="specialties">Specialità / ambienti di immersione</label><input id="specialties" type="text" placeholder="es. Grotta, CCR, DPV, Sidemount" bind:value={f.specialties} /></div>
          </div>
        </div>

        <!-- C - Declarations -->
        <div class="lr-section">
          <h2><span class="lr-num">C</span> Dichiaro che</h2>
          <ul class="lr-checklist">
            {#each declarations as d, i}
              <li><label><input type="checkbox" bind:checked={declChecked[i]} /><span>{d}</span></label></li>
            {/each}
          </ul>
        </div>

        <!-- D - Agreements -->
        <div class="lr-section">
          <h2><span class="lr-num">D</span> Dichiaro e mi impegno a quanto segue</h2>
          <ul class="lr-checklist">
            {#each agreements as a, i}
              <li><label><input type="checkbox" bind:checked={agreeChecked[i]} /><span>{a}</span></label></li>
            {/each}
          </ul>
        </div>

        <!-- Policies -->
        <div class="lr-policy">
          <h3>Politica di cancellazione</h3>
          <p>Le cancellazioni effettuate meno di 12 ore prima dell'immersione programmata saranno addebitate al 100% del prezzo concordato. Le mancate presentazioni saranno addebitate per intero.</p>
          <h3>Codice di condotta e tutela ambientale</h3>
          <p>Tutti i subacquei sono tenuti a rispettare l'ambiente marino e i fragili sistemi di grotte. Qualsiasi subacqueo che danneggi deliberatamente l'ambiente, disturbi le formazioni o violi le norme di conservazione sarà escluso immediatamente da ulteriori attività subacquee, senza alcun rimborso.</p>
        </div>

        <!-- Minor toggle -->
        <div class="lr-section">
          <label class="lr-minor-toggle"><input type="checkbox" bind:checked={isMinor} /><span>Firmo per conto di un minorenne (è richiesto il consenso del genitore o del tutore legale)</span></label>
        </div>

        <!-- E - Signature -->
        <div class="lr-section">
          <h2><span class="lr-num">E</span> Firma</h2>
          <div class="lr-grid">
            <div class="lr-group"><label for="place">Luogo</label><input id="place" type="text" bind:value={f.place} /></div>
            <div class="lr-group"><label for="date">Data</label><input id="date" type="date" bind:value={f.date} /></div>
          </div>
          <p class="lr-hint">Disegna qui sotto la tua firma con il mouse o con il dito.</p>
          <div class="lr-sig"><canvas bind:this={sigCanvas}></canvas></div>
          <button type="button" class="lr-clear" on:click={clearSig}>Cancella firma</button>
        </div>

        <!-- F - Guardian -->
        {#if isMinor}
          <div class="lr-section">
            <h2><span class="lr-num">F</span> Genitore / tutore legale</h2>
            <div class="lr-grid">
              <div class="lr-group lr-col-2"><label for="gname">Nome e cognome del genitore/tutore *</label><input id="gname" type="text" bind:value={guardian.name} /></div>
              <div class="lr-group"><label for="gplace">Luogo</label><input id="gplace" type="text" bind:value={guardian.place} /></div>
              <div class="lr-group"><label for="gdate">Data</label><input id="gdate" type="date" bind:value={guardian.date} /></div>
            </div>
            <p class="lr-hint">Firma del genitore/tutore:</p>
            <div class="lr-sig"><canvas bind:this={guardianCanvas}></canvas></div>
            <button type="button" class="lr-clear" on:click={clearGuardian}>Cancella firma</button>
          </div>
        {/if}

        {#if error}<p class="lr-error">{error}</p>{/if}

        <div class="lr-submit">
          <button type="submit" class="btn btn-teal btn-large" disabled={saving}>{saving ? 'Generazione in corso…' : 'Firma e salva in PDF'}</button>
          <p class="lr-note">Verrà generato un PDF firmato e scaricato sul tuo dispositivo.</p>
        </div>
      </form>
    {/if}
  </div>
</section>

<style>
  .lr-form { display: flex; flex-direction: column; gap: 1.75rem; }
  .lr-section { background: #fff; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.75rem; }
  .lr-section h2 { display: flex; align-items: center; gap: .75rem; font-size: 1.2rem; margin: 0 0 1.25rem; }
  .lr-num { width: 30px; height: 30px; flex-shrink: 0; border-radius: 50%; background: var(--teal); color: #fff; font-size: .9rem; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .lr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .lr-col-2 { grid-column: 1 / -1; }
  .lr-group { display: flex; flex-direction: column; gap: .4rem; }
  .lr-group label { font-size: .82rem; font-weight: 600; color: var(--charcoal); }
  .lr-group input { padding: .75rem .9rem; border: 1px solid var(--border); border-radius: 10px; font-size: .95rem; font-family: inherit; }
  .lr-group input:focus { outline: none; border-color: var(--teal); }

  .lr-checklist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .85rem; }
  .lr-checklist label { display: flex; gap: .75rem; align-items: flex-start; cursor: pointer; font-size: .9rem; line-height: 1.55; color: var(--text-muted); }
  .lr-checklist input { margin-top: .2rem; width: 18px; height: 18px; flex-shrink: 0; accent-color: var(--teal); cursor: pointer; }

  .lr-policy { background: rgba(26,140,142,.05); border: 1px solid rgba(26,140,142,.2); border-radius: var(--radius-lg); padding: 1.5rem 1.75rem; }
  .lr-policy h3 { font-size: .95rem; margin: 0 0 .35rem; color: var(--charcoal); }
  .lr-policy h3:not(:first-child) { margin-top: 1.1rem; }
  .lr-policy p { font-size: .85rem; color: var(--text-muted); line-height: 1.6; margin: 0; }

  .lr-minor-toggle { display: flex; gap: .75rem; align-items: center; cursor: pointer; font-weight: 600; font-size: .92rem; }
  .lr-minor-toggle input { width: 18px; height: 18px; accent-color: var(--teal); }

  .lr-hint { font-size: .82rem; color: var(--text-muted); margin: 1rem 0 .6rem; }
  .lr-sig { border: 2px dashed var(--border); border-radius: 12px; background: #fafafa; }
  .lr-sig canvas { width: 100%; height: 160px; display: block; touch-action: none; cursor: crosshair; }
  .lr-clear { margin-top: .6rem; background: none; border: none; color: var(--teal); font-weight: 600; font-size: .85rem; cursor: pointer; padding: 0; }

  .lr-error { color: var(--red, #ff453a); background: rgba(255,69,58,.08); border: 1px solid rgba(255,69,58,.25); border-radius: 10px; padding: .9rem 1.1rem; font-size: .9rem; font-weight: 600; margin: 0; }
  .lr-submit { text-align: center; }
  .lr-note { font-size: .8rem; color: var(--text-muted); margin: .9rem 0 0; }

  .lr-success { text-align: center; max-width: 520px; margin: 0 auto; padding: 2rem 0; }
  .lr-check { width: 80px; height: 80px; border-radius: 50%; background: rgba(48,209,88,.12); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; }
  .lr-success h2 { margin: 0 0 .75rem; }
  .lr-success p { color: var(--text-muted); line-height: 1.6; margin: 0 0 1.75rem; }

  @media (max-width: 600px) {
    .lr-grid { grid-template-columns: 1fr; }
    .lr-section { padding: 1.25rem; }
  }
</style>
