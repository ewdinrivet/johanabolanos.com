/* Microsoft Clarity (estadísticas). Proyecto de johanabolanos.com. */
(function(c,l,a,r,i,t,y){
  if (!/johanabolanos\.com$/.test(location.hostname)) return; /* solo en el sitio real, no en pruebas */
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zldfdz4o1c");
{
  const menu = document.querySelector('.menu-btn');
  const links = document.querySelector('.links');
  if (menu && links) {
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  const gal = document.querySelector('.gal');
  if (gal) {
    const items = [...gal.querySelectorAll('button')];
    const filters = document.querySelectorAll('.filters button');
    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.setAttribute('aria-pressed', x === f ? 'true' : 'false'));
      const c = f.dataset.cat;
      items.forEach(b => { b.hidden = !(c === 'all' || b.dataset.cat.split(' ').includes(c)); });
    }));
    const dlg = document.querySelector('dialog.lb');
    const img = dlg.querySelector('img');
    const cap = dlg.querySelector('figcaption');
    let idx = 0;
    const visible = () => items.filter(b => !b.hidden);
    const show = i => {
      const v = visible();
      idx = (i + v.length) % v.length;
      const b = v[idx];
      img.src = b.dataset.full;
      img.alt = b.querySelector('img').alt;
      cap.textContent = b.dataset.label || '';
    };
    items.forEach(b => b.addEventListener('click', () => {
      show(visible().indexOf(b));
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    }));
    dlg.querySelector('.x').addEventListener('click', () => dlg.close());
    dlg.querySelector('.pv').addEventListener('click', () => show(idx - 1));
    dlg.querySelector('.nx').addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.tagName === 'FIGURE') dlg.close(); });
  }

  const form = document.querySelector('form.lead-form:not(.report-form)');
  if (form) {
    document.querySelectorAll('.paths a[data-obj]').forEach(a => a.addEventListener('click', () => {
      const s = form.querySelector('select[name="objetivo"]');
      if (s) s.value = a.dataset.obj;
    }));
    const err = form.querySelector('.err');
    const ok = form.querySelector('.ok');
    form.addEventListener('input', () => { err.textContent = ''; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const name = (d.get('nombre') || '').toString().trim();
      const goal = (d.get('objetivo') || '').toString();
      const tel = (d.get('telefono') || '').toString().trim();
      const zcfg = form.dataset.zoho ? JSON.parse(form.dataset.zoho) : null;
      if (!name || !goal || (zcfg && (!/^\+?[\d\s()-]{7,}$/.test(tel) || !d.get('consent')))) { err.textContent = form.dataset.err; return; }
      const parts = [form.dataset.hello + ' ' + name + '.', form.dataset.goal + ' ' + goal + '.'];
      const zona = (d.get('zona') || '').toString().trim();
      const bud = (d.get('presupuesto') || '').toString();
      const when = (d.get('plazo') || '').toString();
      if (bud) parts.push(form.dataset.budget + ' ' + bud + '.');
      if (when) parts.push(form.dataset.when + ' ' + when + '.');
      const msg = (d.get('mensaje') || '').toString().trim();
      if (zona) parts.push(form.dataset.zone + ' ' + zona + '.');
      if (msg) parts.push(msg);
      if (zcfg && !d.get('website')) {
        // Guarda el contacto en Zoho CRM (Web-to-Lead) en un iframe oculto y luego abre WhatsApp.
        let frame = document.querySelector('iframe[name=zoho-home]');
        if (!frame) { frame = document.createElement('iframe'); frame.name = 'zoho-home'; frame.hidden = true; frame.setAttribute('aria-hidden', 'true'); document.body.appendChild(frame); }
        const lb = (form.dataset.labels || '').split('|');
        const desc = [form.dataset.desc, lb[0] + ': ' + goal, zona && lb[1] + ': ' + zona, bud && lb[2] + ': ' + bud, when && lb[3] + ': ' + when, msg && lb[4] + ': ' + msg, lb[5]].filter(Boolean).join('\n');
        const np = name.split(/\s+/);
        const z = document.createElement('form');
        z.action = zcfg.action; z.method = 'POST'; z.target = 'zoho-home'; z.acceptCharset = 'UTF-8'; z.hidden = true;
        const fields = { xnQsjsdp: zcfg.xnQsjsdp, xmIwtLD: zcfg.xmIwtLD, actionType: zcfg.actionType, returnURL: zcfg.returnURL,
          zc_gad: '', aG9uZXlwb3Q: '', 'First Name': np[0], 'Last Name': np.length > 1 ? np.slice(1).join(' ') : np[0],
          Phone: tel, Description: desc };
        Object.entries(fields).forEach(([n, v]) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = n; i.value = v || ''; z.appendChild(i); });
        document.body.appendChild(z); z.submit(); setTimeout(() => z.remove(), 3000);
      }
      const url = 'https://wa.me/573124066324?text=' + encodeURIComponent(parts.join(' '));
      const a = ok.querySelector('a');
      a.href = url;
      ok.style.display = 'block';
      try { window.open(url, '_blank', 'noopener'); } catch (_) {}
    });
  }
}
