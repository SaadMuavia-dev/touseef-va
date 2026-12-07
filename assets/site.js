(function () {
  var d = document;

  /* ---------- mobile menu ---------- */
  var b = d.querySelector('.burger'), m = d.getElementById('menu');
  if (b && m) {
    b.addEventListener('click', function () {
      var o = m.classList.toggle('open');
      b.setAttribute('aria-expanded', o);
    });
    m.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        m.classList.remove('open');
        b.setAttribute('aria-expanded', false);
      }
    });
  }

  /* ---------- contact: WhatsApp or Email ---------- */
  var wa = d.getElementById('wa-form'), em = d.getElementById('ejs-form');
  if (!wa || !em) return;

  var cfg = window.EMAILJS_CONFIG || {};
  var WA_NUMBER = String(cfg.WHATSAPP_NUMBER || '923207659734').replace(/\D/g, '');
  var FALLBACK = 'Please email toseef.commerce@gmail.com or WhatsApp +92 320 7659734.';

  function field(form, name) { return form.elements.namedItem(name); }
  function status(form) { return form.querySelector('.form-status'); }
  function say(form, cls, text) {
    var s = status(form);
    s.className = 'form-status' + (cls ? ' ' + cls : '');
    s.textContent = text;
    return s;
  }

  /* switch between the two forms */
  var radios = d.querySelectorAll('input[name="via"]');
  function show(via) {
    wa.hidden = via !== 'whatsapp';
    em.hidden = via !== 'email';
  }
  for (var i = 0; i < radios.length; i++) {
    radios[i].addEventListener('change', function () { if (this.checked) show(this.value); });
  }

  /* ?topic=Free+Audit+Request and ?via=email deep links */
  var params = new URLSearchParams(location.search);
  var topic = params.get('topic');
  if (topic) {
    [wa, em].forEach(function (f) {
      var sel = field(f, 'form_type');
      for (var k = 0; k < sel.options.length; k++) {
        if (sel.options[k].text === topic) sel.selectedIndex = k;
      }
    });
  }
  var via = params.get('via');
  if (via === 'email' || via === 'whatsapp') {
    for (var j = 0; j < radios.length; j++) radios[j].checked = radios[j].value === via;
    show(via);
  }

  /* ---------- WhatsApp: build one message, open the chat ---------- */
  var waBusy = false;
  wa.addEventListener('submit', function (e) {
    e.preventDefault();
    if (waBusy) return;
    if (!wa.checkValidity()) { wa.reportValidity(); return; }

    var text = [
      'Hello Touseef, I am contacting you from your website.',
      '',
      'Name: ' + field(wa, 'name').value.trim(),
      'I want to: ' + field(wa, 'form_type').value,
      '',
      'Message:',
      field(wa, 'message').value.trim()
    ].join('\n');
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);

    waBusy = true;
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (_) {} }
    else { window.location.href = url; }   /* pop-up blocked: redirect this tab */

    var s = say(wa, 'ok', 'Opening WhatsApp. Tap Send in the chat to deliver your message. ');
    var a = d.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = 'Did not open? Tap here.';
    s.appendChild(a);
    setTimeout(function () { waBusy = false; }, 2000);
  });

  /* ---------- Email: send through EmailJS ---------- */
  em.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!em.checkValidity()) { em.reportValidity(); return; }

    /* honeypot: bots fill the hidden field, people never see it */
    if (field(em, 'website').value) {
      say(em, 'ok', 'Thank you! Your message has been sent. I will reply soon.');
      em.reset();
      return;
    }

    var c = window.EMAILJS_CONFIG;
    if (!window.emailjs || !c) {
      say(em, 'err', 'Email could not be sent right now. ' + FALLBACK);
      return;
    }

    field(em, 'goals').value = field(em, 'message').value;
    var btn = em.querySelector('button[type=submit]'), old = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…';
    say(em, '', '');

    emailjs.sendForm(c.SERVICE_ID, c.TEMPLATE_ID, em, { publicKey: c.PUBLIC_KEY }).then(
      function () {
        say(em, 'ok', 'Thank you! Your message has been sent. I will reply soon.');
        em.reset();
      },
      function (err) {
        console.error(err);
        say(em, 'err', 'Sorry, it could not be sent. ' + FALLBACK);
      }
    ).then(function () {
      btn.disabled = false; btn.textContent = old;
    });
  });
})();
