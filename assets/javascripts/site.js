(() => {
  'use strict';
  const script = document.currentScript;
  const $ = (s, root = document) => root.querySelector(s);
  let active = null, trigger = null, searchPromise = null, sequence = 0;
  const field = $('.search-field'), results = $('.search-wrapper .results');
  function closeOverlay() {
    if (!active) return;
    active.style.display = ''; $('.overlay-form', active).classList.remove('active');
    document.body.classList.remove('nav-overlay','search-overlay'); active = null;
    if (trigger) { trigger.setAttribute('aria-expanded','false'); trigger.focus(); }
  }
  function openOverlay(type, button) {
    closeOverlay(); active = $('.' + type + '-wrapper'); if (!active) return;
    trigger = button; button.setAttribute('aria-expanded','true'); active.style.display = 'block';
    $('.overlay-form', active).classList.add('active'); document.body.classList.add(type+'-overlay');
    (type === 'search' ? field : $('.btn-close', active)).focus();
  }
  document.querySelectorAll('.nav-global .btn-menu, .nav-global .btn-search').forEach(b => {
    b.setAttribute('aria-expanded','false'); b.addEventListener('click', e => { e.preventDefault(); openOverlay(b.classList.contains('btn-menu') ? 'nav' : 'search', b); });
  });
  document.querySelectorAll('.overlay-wrapper .btn-close').forEach(b => b.addEventListener('click', closeOverlay));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeOverlay();
    if (active && e.key === 'Tab') {
      const items = [...active.querySelectorAll('a[href],button,input')];
      if (!items.length) return;
      if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === items.at(-1)) { e.preventDefault(); items[0].focus(); }
    }
  });
  function message(s) { results.replaceChildren(); const li = document.createElement('li'); li.textContent = s; results.append(li); }
  if (field && results) field.addEventListener('input', async () => {
    const id = ++sequence, q = field.value.trim().toLocaleLowerCase();
    if (!q) { results.replaceChildren(); return; }
    try {
      searchPromise ||= fetch(script.dataset.search).then(r => { if (!r.ok) throw Error('Search unavailable'); return r.json(); }).catch(e => { searchPromise = null; throw e; });
      const posts = await searchPromise; if (id !== sequence) return;
      results.replaceChildren();
      const matches = posts.filter(p => p.title.toLocaleLowerCase().includes(q));
      if (!matches.length) return message('No results / نتیجه‌ای یافت نشد');
      matches.slice(0,30).forEach(p => { const li = document.createElement('li'), a = document.createElement('a'); a.href = p.url; a.textContent = p.title + ' — ' + p.shortdate; li.append(a); results.append(li); });
    } catch (_) { if (id === sequence) message('Search unavailable. Try again.'); }
  });
  const back = $('.the-footer .back-to-top');
  if (back) { const update = () => { back.style.display = innerWidth > 960 && scrollY > 250 ? 'block' : 'none'; }; addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update(); }
  // Accessible native lightbox; original links still work without JavaScript.
  if (typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog'); dialog.id = 'image-viewer'; dialog.setAttribute('aria-label','Image preview');
    const close = document.createElement('button'); close.type='button'; close.textContent='Close / بستن';
    const img = document.createElement('img'); dialog.append(close,img); document.body.append(dialog);
    close.addEventListener('click', () => dialog.close()); dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
    document.querySelectorAll('a.post-image').forEach(a => a.addEventListener('click', e => { if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return; e.preventDefault(); img.src=a.href; img.alt=$('img',a)?.alt || ''; dialog.showModal(); }));
    dialog.addEventListener('close', () => img.removeAttribute('src'));
  }
})();
