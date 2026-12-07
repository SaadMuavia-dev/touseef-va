(function () {
  var d = document;

  /* mobile menu */
  var b = d.querySelector('.burger'), m = d.getElementById('menu');
  if (b && m) {
    b.addEventListener('click', function () {
      var o = m.classList.toggle('open');
      b.setAttribute('aria-expanded', o);
    });
    m.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { m.classList.remove('open'); b.setAttribute('aria-expanded', false); }
    });
  }

  /* contact form (EmailJS) */
  var f = d.getElementById('ejs-form');
  if (!f) return;

  var st = d.getElementById('form-status');
  var topic = d.getElementById('topic');
  var modal = d.getElementById('msg-modal');
  var lastFocus = null;

  /* preselect topic from ?topic=... */
  var q = new URLSearchParams(location.search).get('topic');
  if (q && topic) {
    for (var i = 0; i < topic.options.length; i++) {
      if (topic.options[i].text === q) topic.selectedIndex = i;
    }
  }

  /* popup */
  function openModal(ok, title, text) {
    if (!modal) { alert(title + '\n' + text); return; }
    var box = modal.querySelector('.modal-box');
    d.getElementById('modal-title').textContent = title;
    d.getElementById('modal-text').textContent = text;
    var ic = d.getElementById('modal-ic');
    ic.className = 'modal-ic ' + (ok ? 'ok' : 'err');
    ic.textContent = ok ? '\u2713' : '!';
    lastFocus = d.activeElement;
    modal.hidden = false;
    d.body.style.overflow = 'hidden';
    box.focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    d.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (modal) {
    d.getElementById('modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  function setStatus(cls, text) { st.className = 'form-status ' + cls; st.textContent = text; }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }

    var c = window.EMAILJS_CONFIG;
    if (!window.emailjs || !c || !c.SERVICE_ID || !c.TEMPLATE_ID || !c.PUBLIC_KEY) {
      setStatus('err', 'The form could not load. Please email toseef.commerce@gmail.com or WhatsApp +92 320 7659734.');
      openModal(false, 'Could not send', 'The form could not load. Please email toseef.commerce@gmail.com or WhatsApp +92 320 7659734.');
      return;
    }

    f.elements.goals.value = f.elements.message.value;
    var btn = f.querySelector('button[type=submit]'), old = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending\u2026'; setStatus('', '');

    emailjs.sendForm(c.SERVICE_ID, c.TEMPLATE_ID, f, { publicKey: c.PUBLIC_KEY }).then(function () {
      f.reset();
      if (topic) topic.selectedIndex = 0;
      setStatus('ok', 'Message sent successfully.');
      openModal(true, 'Message sent successfully!', 'Thank you. I received your message and will reply soon.');
    }, function (err) {
      console.error('EmailJS error:', err);
      var msg = 'Sorry, your message could not be sent. Please email toseef.commerce@gmail.com or WhatsApp +92 320 7659734.';
      setStatus('err', msg);
      openModal(false, 'Message not sent', msg);
    }).then(function () { btn.disabled = false; btn.textContent = old; });
  });
})();
