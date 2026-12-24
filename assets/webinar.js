/* Inscripción al webinar: guarda el contacto en Zoho CRM (Web-to-Lead) sin salir de la página. */
{
  const form = document.getElementById('webinar-form');
  const Z = JSON.parse(document.getElementById('webinar-cfg').textContent);
  const cal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Webinar de Johana Bolaños: cómo comprar bien un inmueble') +
    '&dates=20270211T000000Z/20270211T010000Z&ctz=America/Bogota&details=' + encodeURIComponent('El enlace de conexión llega por correo o WhatsApp antes de la sesión. Más información: https://johanabolanos.com/webinar');
  const wa = 'https://wa.me/573124066324?text=' + encodeURIComponent('Hola Johana, quiero saber cuándo es el próximo webinar.');
  if (Date.now() > Date.parse(form.dataset.until)) {
    form.innerHTML = '<h2 style="font-size:28px">Este webinar ya pasó</h2><p style="margin:0">Escríbeme y te aviso cuándo es el próximo.</p><a class="btn btn-navy" href="' + wa + '" target="_blank" rel="noopener">Avísame del próximo</a>';
  } else {
    const err = form.querySelector('.err');
    const val = n => form.elements[n].value.trim();
    form.addEventListener('input', () => { err.textContent = ''; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = val('nombre'), phone = val('telefono'), email = val('correo');
      const msgs = [];
      if (!name) msgs.push('Escribe tu nombre.');
      if (!/^\+?[\d\s()-]{7,}$/.test(phone)) msgs.push('Escribe un celular válido.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) msgs.push('Escribe un correo válido.');
      if (!form.elements.consent.checked) msgs.push('Debes autorizar el tratamiento de tus datos.');
      if (msgs.length) { err.textContent = msgs.join(' '); return; }
      if (form.elements.website.value) return;
      const frame = document.createElement('iframe');
      frame.name = 'zoho-webinar'; frame.hidden = true; frame.setAttribute('aria-hidden', 'true');
      document.body.appendChild(frame);
      const parts = name.split(/\s+/);
      const z = document.createElement('form');
      z.action = Z.action; z.method = 'POST'; z.target = 'zoho-webinar'; z.acceptCharset = 'UTF-8'; z.hidden = true;
      const fields = { xnQsjsdp: Z.xnQsjsdp, xmIwtLD: Z.xmIwtLD, actionType: Z.actionType, returnURL: Z.returnURL,
        zc_gad: '', aG9uZXlwb3Q: '', 'First Name': parts[0], 'Last Name': parts.length > 1 ? parts.slice(1).join(' ') : parts[0],
        Email: email, Phone: phone, 'Lead Source': 'Webinar', Description: 'Inscripción webinar\nTu cupo está reservado.\nTema: Cómo comprar bien un inmueble\nFecha: miércoles 10 de febrero de 2027, 7:00 p. m. (hora de Colombia)\nEn línea y sin costo\nAntes de la sesión te enviaré el enlace de conexión.' };
      Object.entries(fields).forEach(([n, v]) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = n; i.value = v || ''; z.appendChild(i); });
      document.body.appendChild(z); z.submit();
      form.innerHTML = '<div role="status" tabindex="-1" style="display:grid;gap:14px"><h2 style="font-size:28px">Recibimos tu inscripción</h2><p style="margin:0">Nos vemos el miércoles 10 de febrero a las 7:00 p. m., hora de Colombia. Te enviaremos el enlace antes de la sesión.</p><a class="btn btn-navy" href="' + cal + '" target="_blank" rel="noopener">Agregar a Google Calendar</a></div>';
      form.querySelector('[role=status]').focus();
    });
  }
}
