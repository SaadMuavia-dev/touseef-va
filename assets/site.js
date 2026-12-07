(function(){
  var d=document;
  /* mobile menu */
  var b=d.querySelector('.burger'),m=d.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);});
    m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded',false);}});}
  /* contact form (EmailJS) */
  var f=d.getElementById('ejs-form');if(!f)return;
  var st=d.getElementById('form-status'),t=d.getElementById('topic'),sf=d.getElementById('store-f');
  function sync(){var need=/Audit|Health/.test(t.value);sf.hidden=!need;sf.querySelector('input').required=need;}
  var q=new URLSearchParams(location.search).get('topic');
  if(q){for(var i=0;i<t.options.length;i++){if(t.options[i].text===q)t.selectedIndex=i;}}
  t.addEventListener('change',sync);sync();
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!f.checkValidity()){f.reportValidity();return;}
    var c=window.EMAILJS_CONFIG;
    if(!window.emailjs||!c){st.className='form-status err';st.textContent='Form is not configured yet.';return;}
    f.elements.goals.value=f.elements.message.value;
    var btn=f.querySelector('button[type=submit]'),old=btn.textContent;
    btn.disabled=true;btn.textContent='Sending…';st.className='form-status';st.textContent='';
    emailjs.sendForm(c.SERVICE_ID,c.TEMPLATE_ID,f,{publicKey:c.PUBLIC_KEY}).then(function(){
      st.className='form-status ok';st.textContent='Thank you! Your message has been sent. I will reply soon.';f.reset();sync();
    },function(err){
      console.error(err);st.className='form-status err';
      st.textContent='Sorry, it could not be sent. Please email toseef.commerce@gmail.com or WhatsApp +92 320 7659734.';
    }).then(function(){btn.disabled=false;btn.textContent=old;});
  });
})();
