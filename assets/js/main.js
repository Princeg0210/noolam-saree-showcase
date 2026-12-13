/* NOOLAM — interactions */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- hero opening sequence ----------------
     The curtain timeline starts only once its image is decoded, so a slow
     connection can never skip past the first shot. */
  (() => {
    const hero = $('.hero');
    if (!hero) return;
    const img = $('.hero-shot.curtain img', hero);
    let settled = false;
    const play = () => { if (settled) return; settled = true; hero.classList.add('is-play'); };
    const skip = () => { if (settled) return; settled = true; hero.classList.add('is-fallback'); };
    if (!img) { skip(); return; }
    const decodeThenPlay = () => { if (img.decode) img.decode().then(play, play); else play(); };
    if (img.complete && img.naturalWidth) decodeThenPlay();
    else {
      img.addEventListener('load', decodeThenPlay, { once: true });
      img.addEventListener('error', skip, { once: true });
      setTimeout(() => { if (settled) return; (img.complete && img.naturalWidth) ? decodeThenPlay() : skip(); }, 2500);
    }
  })();

  /* ---------------- state ---------------- */
  const store = {
    bag: load('noolam.bag', []),
    wish: load('noolam.wish', [])
  };
  function load(k, d) {
    try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
  }
  function save() {
    localStorage.setItem('noolam.bag', JSON.stringify(store.bag));
    localStorage.setItem('noolam.wish', JSON.stringify(store.wish));
  }

  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2200);
  }

  /* ---------------- bag + wishlist ---------------- */
  function addToBag(item) {
    const found = store.bag.find(i => i.id === item.id);
    if (found) found.qty += 1;
    else store.bag.push({ ...item, qty: 1 });
    save(); renderBag(); toast(item.name + ' added to bag');
  }
  function addManyToBag(items, label) {
    items.forEach(it => {
      const found = store.bag.find(i => i.id === it.id);
      if (found) found.qty += 1;
      else store.bag.push({ ...it, qty: 1 });
    });
    save(); renderBag(); toast(label);
  }
  function removeFromBag(id) {
    store.bag = store.bag.filter(i => i.id !== id);
    save(); renderBag();
  }
  function toggleWish(item) {
    const i = store.wish.findIndex(w => w.id === item.id);
    if (i > -1) { store.wish.splice(i, 1); toast('Removed from saved pieces'); }
    else { store.wish.push(item); toast(item.name + ' saved'); }
    save(); renderWish(); syncHearts();
    return store.wish.some(w => w.id === item.id);
  }
  const isWished = id => store.wish.some(w => w.id === id);

  function renderBag() {
    const body = $('#bagItems');
    const count = store.bag.reduce((n, i) => n + i.qty, 0);
    const badge = $('#bagCount');
    badge.textContent = count;
    badge.classList.toggle('on', count > 0);

    if (!store.bag.length) {
      body.innerHTML = '<p class="empty">Your bag is empty. Try a look, or pick a silk off the rack.</p>';
    } else {
      body.innerHTML = store.bag.map(i => `
        <div class="cart-row">
          <img src="${i.img}" alt="" />
          <div class="cart-info">
            <h6>${i.name}</h6>
            <span>${inr(i.price)}</span>
            <div class="qty">
              <button data-q="-1" data-id="${i.id}">−</button><b>${i.qty}</b><button data-q="1" data-id="${i.id}">+</button>
            </div>
          </div>
          <div class="cart-right">${inr(i.price * i.qty)}<br /><button class="cart-remove" data-remove="${i.id}">remove</button></div>
        </div>`).join('');
    }
    const total = store.bag.reduce((n, i) => n + i.price * i.qty, 0);
    $('#bagTotal').textContent = inr(total);
  }
  function renderWish() {
    const body = $('#wishItems');
    const count = store.wish.length;
    const badge = $('#wishCount');
    badge.textContent = count;
    badge.classList.toggle('on', count > 0);
    if (!count) {
      body.innerHTML = '<p class="empty">Nothing saved yet. Tap a heart on any piece.</p>';
      return;
    }
    body.innerHTML = store.wish.map(i => `
      <div class="cart-row">
        <img src="${i.img}" alt="" />
        <div class="cart-info"><h6>${i.name}</h6><span>${inr(i.price)}</span></div>
        <div class="cart-right"><button class="cart-remove" data-unwish="${i.id}">remove</button></div>
      </div>`).join('');
  }
  function syncHearts() {
    $$('[data-heart-id]').forEach(b => b.classList.toggle('on', isWished(b.dataset.heartId)));
    $('#lookHeart').classList.toggle('on', isWished('look-' + LOOKS[lookIndex].name));
    $('#bridalHeart').classList.toggle('on', isWished('bridal-' + BRIDAL[bridalIndex].name));
    if (detailItem) $('#detailHeart').classList.toggle('on', isWished(detailItem.id));
  }

  $('#bagItems').addEventListener('click', e => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const item = store.bag.find(i => i.id === q.dataset.id);
      if (item) {
        item.qty += Number(q.dataset.q);
        if (item.qty <= 0) store.bag = store.bag.filter(i => i.id !== item.id);
        save(); renderBag();
      }
    }
    const r = e.target.closest('[data-remove]');
    if (r) removeFromBag(r.dataset.remove);
  });
  $('#wishItems').addEventListener('click', e => {
    const r = e.target.closest('[data-unwish]');
    if (r) {
      const item = store.wish.find(w => w.id === r.dataset.unwish);
      store.wish = store.wish.filter(w => w.id !== r.dataset.unwish);
      save(); renderWish(); syncHearts();
      if (item) toast(item.name + ' removed');
    }
  });

  $('#checkoutBtn').addEventListener('click', () => {
    const note = $('#checkoutNote');
    note.textContent = store.bag.length
      ? 'Design demo: the bag holds ' + store.bag.reduce((n, i) => n + i.qty, 0) + ' piece(s) and no payment is taken. A real store would hand this to a payment gateway here.'
      : 'Your bag is empty — add a piece first.';
    note.style.color = 'var(--maroon)';
  });

  /* drawers */
  const scrim = $('#scrim');
  function openDrawer(id) {
    closeDrawers();
    $('#' + id).classList.add('open');
    scrim.classList.add('on');
    document.body.classList.add('locked');
  }
  function closeDrawers() {
    $$('.drawer').forEach(d => d.classList.remove('open'));
    scrim.classList.remove('on');
    document.body.classList.remove('locked');
  }
  $('#bagBtn').addEventListener('click', () => openDrawer('bagDrawer'));
  $('#wishBtn').addEventListener('click', () => openDrawer('wishDrawer'));
  scrim.addEventListener('click', closeDrawers);
  $$('[data-close]').forEach(b => b.addEventListener('click', closeDrawers));

  /* ---------------- ticker ---------------- */
  const tickHTML = TICKER.map(([a, b]) => `<span class="tick"><i>◆</i><b>${a}</b>${b}</span>`).join('');
  $('#tickerTrack').innerHTML = tickHTML + tickHTML;

  /* ---------------- nav ---------------- */
  const nav = $('#nav');
  const links = $$('.nav-link');
  const sections = links.map(a => $(a.getAttribute('href')));
  function onScroll() {
    nav.classList.toggle('is-solid', window.scrollY > 40);
    let active = 0;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.42) active = i;
    });
    links.forEach((l, i) => l.classList.toggle('is-active', i === active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  const revealAll = () => {
    $$('.reveal:not(.in)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add('in');
    });
  };
  window.addEventListener('scroll', revealAll, { passive: true });
  window.addEventListener('load', () => { revealAll(); setTimeout(revealAll, 600); });
  onScroll();

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$('.section, .arch, .weave-cards article').forEach(el => {
    el.classList.add('reveal'); io.observe(el);
  });

  /* ---------------- archive ---------------- */
  $('#archGrid').innerHTML = MOODS.map((m, i) => `
    <a class="arch" href="#rack" aria-label="${m.label}">
      <div class="finial"></div>
      <div class="arch-frame">
        <div class="arch-clip"><img src="${m.img}" alt="${m.label}" loading="${i < 2 ? 'eager' : 'lazy'}" /></div>
        <svg viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 3.2 C50 3.2 58.5 19.2 61.2 29.8 L61.2 40 L70 40 L70 50 L79 50 L79 160 L21 160 L21 50 L30 50 L30 40 L38.8 40 L38.8 29.8 C41.5 19.2 50 3.2 50 3.2 Z" />
        </svg>
      </div>
      <div class="arch-label">${m.label}</div>
    </a>`).join('');

  /* ---------------- try the look ---------------- */
  const track = $('#lookTrack');
  track.innerHTML = LOOKS.map((l, i) => `
    <div class="look-item" data-i="${i}">
      <img src="${l.img}" alt="${l.name}" loading="${i < 3 ? 'eager' : 'lazy'}" draggable="false" />
    </div>`).join('');

  let lookIndex = 0;
  const lookItems = $$('.look-item', track);

  function centreOf(el) {
    const r = el.getBoundingClientRect();
    return r.left + r.width / 2;
  }
  function setLook(i, smooth = true) {
    lookIndex = Math.max(0, Math.min(LOOKS.length - 1, i));
    const el = lookItems[lookIndex];
    if (el) {
      const mid = track.getBoundingClientRect().left + track.clientWidth / 2;
      track.scrollTo({ left: track.scrollLeft + (centreOf(el) - mid), behavior: smooth ? 'smooth' : 'auto' });
    }
    paintLook();
  }
  function syncCentre() {
    const mid = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    lookItems.forEach((el, i) => {
      const d = Math.abs(centreOf(el) - mid);
      if (d < bd) { bd = d; best = i; }
    });
    if (best !== lookIndex) { lookIndex = best; paintLook(); }
  }
  function paintLook() {
    lookItems.forEach((el, i) => {
      el.classList.toggle('is-center', i === lookIndex);
      el.style.setProperty('--i', i);
      el.style.setProperty('--ex', (i < lookIndex ? -26 : 26) + 'px');
    });
    const l = LOOKS[lookIndex];
    $('#lookCounter').textContent = `${lookIndex + 1} of ${LOOKS.length} · ${l.name}`;
    renderPieces(l);
  }
  function renderPieces(look) {
    const list = $('#lookPieces');
    const thumbs = {
      Saree: 'assets/img/rack-s1.jpg', Blouse: 'assets/img/rack-b1.jpg',
      Choker: 'assets/img/jewellery-1.jpg', Jhumkas: 'assets/img/jewellery-2.jpg',
      Ottiyanam: 'assets/img/jewellery-3.jpg', Bangles: 'assets/img/jewellery-4.jpg'
    };
    const pos = {};
    list.innerHTML = look.pieces.map((p, i) => {
      const id = `piece-${look.name}-${i}`;
      return `
      <div class="piece">
        <div class="piece-thumb">
          <img src="${thumbs[p.cat]}" alt="" />
          <span>${i + 1}</span>
        </div>
        <div class="piece-info">
          <div class="piece-cat">Noolam · ${p.cat}</div>
          <div class="piece-name">${p.name}</div>
          <div class="piece-price">${inr(p.price)}</div>
        </div>
        <div class="piece-acts">
          <button class="mini-btn" data-heart-id="${id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></button>
          <button class="mini-btn" data-add-piece="${i}" aria-label="Add ${p.name} to bag"><svg viewBox="0 0 24 24"><use href="#i-plus"/></svg></button>
        </div>
      </div>`;
    }).join('');

    list.querySelectorAll('[data-add-piece]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = look.pieces[Number(btn.dataset.addPiece)];
        addToBag({ id: `piece-${look.name}-${btn.dataset.addPiece}`, name: p.name, price: p.price, img: thumbs[p.cat] });
      });
    });
    list.querySelectorAll('[data-heart-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.heartId.split('-').pop());
        const p = look.pieces[idx];
        toggleWish({ id: btn.dataset.heartId, name: p.name, price: p.price, img: thumbs[p.cat] });
        btn.classList.toggle('on', isWished(btn.dataset.heartId));
      });
    });

    const sum = look.pieces.reduce((n, p) => n + p.price, 0);
    $('#lookStrike').textContent = inr(sum);
    $('#lookBundle').textContent = inr(Math.round(sum * 0.9 / 100) * 100);
    $('#pieceCount').textContent = look.pieces.length;
    syncHearts();
  }

  let scrollTick = false;
  track.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => { scrollTick = false; syncCentre(); });
  }, { passive: true });

  $('#lookPrev').addEventListener('click', () => setLook(lookIndex - 1));
  $('#lookNext').addEventListener('click', () => setLook(lookIndex + 1));

  /* drag to scroll */
  let dragging = false, dragX = 0, dragStart = 0;
  track.addEventListener('pointerdown', e => {
    dragging = true; dragX = e.clientX; dragStart = track.scrollLeft;
    track.classList.add('dragging');
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', e => {
    if (!dragging) return;
    track.scrollLeft = dragStart - (e.clientX - dragX);
  });
  track.addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('dragging');
    syncCentre();
  });
  track.addEventListener('pointercancel', () => { dragging = false; track.classList.remove('dragging'); });
  lookItems.forEach((el, i) => el.addEventListener('click', () => setLook(i)));

  $('#addLook').addEventListener('click', () => {
    const look = LOOKS[lookIndex];
    const items = look.pieces.map((p, i) => ({
      id: `piece-${look.name}-${i}`, name: p.name, price: p.price, img: 'assets/img/rack-s1.jpg'
    }));
    const sum = look.pieces.reduce((n, p) => n + p.price, 0);
    addManyToBag(items, `${look.name} · full look added (${inr(Math.round(sum * 0.9 / 100) * 100)} bundle)`);
  });
  $('#lookHeart').addEventListener('click', () => {
    const look = LOOKS[lookIndex];
    const sum = look.pieces.reduce((n, p) => n + p.price, 0);
    toggleWish({ id: 'look-' + look.name, name: `${look.name} — full look`, price: Math.round(sum * 0.9 / 100) * 100, img: look.img });
    syncHearts();
  });
  window.addEventListener('resize', () => setLook(lookIndex, false));

  /* ---------------- pick a silk ---------------- */
  const silkRow = $('#silkRow');
  silkRow.innerHTML = SILKS.map((s, i) => `
    <div class="silk-card" data-i="${i}" style="background:${s.bg}">
      <div class="silk-title" style="color:${s.ink}">${s.title}</div>
      <div class="silk-model"><img src="${s.img}" alt="${s.title}" loading="lazy" /></div>
      <div class="silk-price">${inr(s.price)}</div>
      <button class="silk-heart" data-heart-id="silk-${i}" aria-label="Save ${s.title}"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></button>
      <button class="silk-add" data-add-silk="${i}" aria-label="Add ${s.title} to bag"><svg viewBox="0 0 24 24"><use href="#i-plus"/></svg></button>
    </div>`).join('');

  const silkCards = $$('.silk-card');
  function fanSilks() {
    const mid = (silkCards.length - 1) / 2;
    silkCards.forEach((c, i) => {
      const d = i - mid;
      const rot = d * 3.2;
      const y = Math.pow(Math.abs(d), 1.55) * 13;
      c.dataset.base = `rotate(${rot}deg) translateY(${y}px)`;
      c.style.transform = c.dataset.base;
      c.style.zIndex = 10 - Math.round(Math.abs(d));
    });
  }
  fanSilks();

  silkCards.forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `${card.dataset.base} rotateX(${-py * 9}deg) rotateY(${px * 11}deg) scale(1.03)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = card.dataset.base; });
    card.addEventListener('pointerdown', () => {
      card.style.transform = `${card.dataset.base} scale(.97)`;
    });
    card.addEventListener('pointerup', () => { card.style.transform = card.dataset.base; });
  });
  silkRow.addEventListener('click', e => {
    const add = e.target.closest('[data-add-silk]');
    if (add) {
      const s = SILKS[Number(add.dataset.addSilk)];
      addToBag({ id: 'silk-' + add.dataset.addSilk, name: s.title, price: s.price, img: s.img });
      return;
    }
    const heart = e.target.closest('[data-heart-id]');
    if (heart) {
      const s = SILKS[Number(heart.dataset.heartId.split('-').pop())];
      toggleWish({ id: heart.dataset.heartId, name: s.title, price: s.price, img: s.img });
      heart.classList.toggle('on', isWished(heart.dataset.heartId));
    }
  });

  /* ---------------- the rack ---------------- */
  const counts = {};
  RACK_CATS.forEach(c => {
    counts[c.id] = c.id === 'all' ? RACK.length : RACK.filter(p => p.cats.includes(c.id)).length;
  });
  $('#rackChips').innerHTML = RACK_CATS.map((c, i) => `
    <button class="chip ${c.id === 'silk' ? 'on' : ''}" data-cat="${c.id}">${c.label}<b>${counts[c.id]}</b></button>`).join('');

  const railItems = $('#railItems');
  railItems.innerHTML = RACK.map(p => `
    <div class="rail-item" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.name}">
      <svg class="hanger" viewBox="0 0 120 44"><use href="#i-hanger"/></svg>
      <img class="garment" src="${p.img}" alt="${p.name}" loading="lazy"
           style="filter:hue-rotate(${p.hue}deg) saturate(${p.hue ? 1.08 : 1})" />
    </div>`).join('');

  let activeCat = 'silk';
  let visibleRack = RACK.filter(p => p.cats.includes('silk'));

  function applyFilter(cat) {
    activeCat = cat;
    $$('.chip').forEach(c => c.classList.toggle('on', c.dataset.cat === cat));
    visibleRack = cat === 'all' ? RACK.slice() : RACK.filter(p => p.cats.includes(cat));
    $$('.rail-item').forEach(el => {
      const p = RACK.find(x => x.id === el.dataset.id);
      el.classList.toggle('is-out', !(cat === 'all' || p.cats.includes(cat)));
    });
    $('#rackCount').textContent = `Explore the collection · ${visibleRack.length} piece${visibleRack.length === 1 ? '' : 's'}`;
    $('#railLabel').classList.remove('on');
  }
  $('#rackChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) applyFilter(chip.dataset.cat);
  });

  applyFilter('silk');

  const railLabel = $('#railLabel');
  $$('.rail-item').forEach(el => {
    const p = RACK.find(x => x.id === el.dataset.id);
    el.addEventListener('mouseenter', () => {
      railLabel.querySelector('.rl-name').textContent = p.name;
      railLabel.querySelector('.rl-price').textContent = inr(p.price);
      railLabel.classList.add('on');
    });
    el.addEventListener('mouseleave', () => railLabel.classList.remove('on'));
    el.addEventListener('click', () => openDetail(p));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(p); } });
  });

  /* detail overlay */
  const detail = $('#detail');
  let detailItem = null;
  let detailSizes = [];

  function openDetail(p) {
    detailItem = p;
    detailSizes = p.kind === 'blouse' ? [32, 34, 36, 38, 40] : [34, 36, 38, 40, 42];
    $('#detailName').textContent = p.name;
    $('#detailPrice').textContent = inr(p.price);
    $('#detailImg').src = p.img;
    $('#detailImg').style.filter = `hue-rotate(${p.hue}deg) saturate(${p.hue ? 1.08 : 1})`;
    $('#detailImg').classList.remove('is-back');
    $$('.view-toggle button').forEach(b => b.classList.toggle('active', b.dataset.view === 'front'));
    $('#detailSizes').innerHTML = detailSizes.map((s, i) => `<button class="size ${i === 3 ? 'oos' : ''}" data-size="${s}">${s}</button>`).join('');
    $('#detailSelect').textContent = 'Select a size';
    $('#detailSelect').classList.remove('is-ready');
    $('#availNote').textContent = '';
    $('#detailHeart').classList.toggle('on', isWished(p.id));
    detail.classList.add('open');
    detail.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  }
  function closeDetail() {
    detail.classList.remove('open');
    detail.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
  }
  $('#detailClose').addEventListener('click', closeDetail);
  detail.addEventListener('click', e => { if (e.target === detail) closeDetail(); });

  function stepDetail(dir) {
    const i = visibleRack.findIndex(p => p.id === detailItem.id);
    const next = visibleRack[(i + dir + visibleRack.length) % visibleRack.length];
    if (next) openDetail(next);
  }
  $('#detailPrev').addEventListener('click', () => stepDetail(-1));
  $('#detailNext').addEventListener('click', () => stepDetail(1));

  $$('.view-toggle button').forEach(b => {
    b.addEventListener('click', () => {
      $$('.view-toggle button').forEach(x => x.classList.toggle('active', x === b));
      $('#detailImg').classList.toggle('is-back', b.dataset.view === 'back');
    });
  });

  $('#detailSizes').addEventListener('click', e => {
    const s = e.target.closest('.size');
    if (!s || s.classList.contains('oos')) {
      if (s) $('#availNote').textContent = 'Size ' + s.dataset.size + ' is out of stock in this piece.';
      return;
    }
    $$('#detailSizes .size').forEach(x => x.classList.toggle('on', x === s));
    $('#detailSelect').textContent = 'Add to bag · size ' + s.dataset.size;
    $('#detailSelect').classList.add('is-ready');
    $('#availNote').textContent = '';
  });
  $('#detailSelect').addEventListener('click', () => {
    const size = $('#detailSizes .size.on');
    if (!size) {
      $('#availNote').textContent = 'Pick a size first — 34 to 42.';
      return;
    }
    addToBag({ id: detailItem.id + '-' + size.dataset.size, name: `${detailItem.name} (${size.dataset.size})`, price: detailItem.price, img: detailItem.img });
  });
  $('#detailHeart').addEventListener('click', () => {
    toggleWish({ id: detailItem.id, name: detailItem.name, price: detailItem.price, img: detailItem.img });
    syncHearts();
  });
  $('#detailAvail').addEventListener('click', () => {
    const note = $('#availNote');
    const sizes = detailSizes.filter((s, i) => i !== 3);
    note.textContent = 'In the Kanchipuram store: ' + sizes.join(', ') + '. Two pieces on the rail, more in the loom queue.';
  });

  /* ---------------- muse film ---------------- */
  const filmVideo = $('#filmVideo');
  const filmFrame = $('.film-frame');
  const filmSound = $('#filmSound');
  filmVideo.addEventListener('click', toggleFilm);
  $('#filmPlay').addEventListener('click', toggleFilm);
  function toggleFilm() {
    if (filmVideo.paused) { filmVideo.play(); filmFrame.classList.add('playing'); }
    else { filmVideo.pause(); filmFrame.classList.remove('playing'); }
  }
  filmSound.addEventListener('click', e => {
    e.stopPropagation();
    filmVideo.muted = !filmVideo.muted;
    filmSound.innerHTML = `<svg viewBox="0 0 24 24"><use href="#i-${filmVideo.muted ? 'mute' : 'sound'}"/></svg><span>Sound ${filmVideo.muted ? 'off' : 'on'}</span>`;
    if (!filmVideo.muted && filmVideo.paused) { filmVideo.play(); filmFrame.classList.add('playing'); }
  });
  filmVideo.addEventListener('ended', () => filmFrame.classList.remove('playing'));

  const colImgs = [
    'assets/img/mood-4.jpg', 'assets/img/mood-5.jpg', 'assets/img/mood-6.jpg',
    'assets/img/mood-1.jpg', 'assets/img/bridal-2.jpg', 'assets/img/mood-3.jpg'
  ];
  function buildCol(el, imgs) {
    const strip = imgs.map(src => `<img src="${src}" alt="" loading="lazy" />`).join('');
    el.innerHTML = `<div class="strip">${strip}${strip}</div>`;
  }
  buildCol($('#filmColL'), [colImgs[0], colImgs[1], colImgs[2]]);
  buildCol($('#filmColR'), [colImgs[3], colImgs[4], colImgs[5]]);

  /* ---------------- muse reels ---------------- */
  const arc = $('#reelArc');
  arc.innerHTML = REELS.map((r, i) => `
    <div class="reel-card" data-i="${i}">
      <img src="${r.img}" alt="${r.title}" loading="lazy" />
      <div class="shade"></div>
      <span class="reel-tag"><i></i>Reel ${r.n}</span>
      <span class="reel-time">${r.time}</span>
      <div class="reel-meta">
        <div class="reel-fabric">${r.fabric}</div>
        <div class="reel-title">${r.title}</div>
        <div class="reel-place">${r.place}</div>
      </div>
      <div class="reel-progress"><i></i></div>
    </div>`).join('');

  const reelCards = $$('.reel-card');
  let reelIndex = 2;
  let reelTimer = null, reelPlaying = !reduce, reelProgress = 0;

  function paintReels() {
    reelCards.forEach((card, i) => {
      const o = i - reelIndex;
      const a = Math.abs(o);
      card.style.transform = `translateX(${o * 122}px) translateZ(${-a * 170}px) rotateY(${-o * 20}deg) translateY(${a * 10}px) scale(${1 - a * 0.05})`;
      card.style.opacity = a > 3 ? 0 : 1 - a * 0.16;
      card.style.zIndex = 20 - a;
      card.style.pointerEvents = a > 3 ? 'none' : 'auto';
      const play = card.querySelector('.reel-play');
      if (a === 0 && !play) {
        card.insertAdjacentHTML('beforeend', '<button class="reel-play" aria-label="Play reel"><svg viewBox="0 0 24 24"><use href="#i-play"/></svg></button>');
      } else if (a !== 0 && play) {
        play.remove();
      }
    });
    const bar = reelCards[reelIndex].querySelector('.reel-progress i');
    if (bar) bar.style.width = reelProgress + '%';
  }
  function setReel(i) {
    reelIndex = Math.max(0, Math.min(REELS.length - 1, i));
    reelProgress = 0;
    paintReels();
  }
  $('#reelPrev').addEventListener('click', () => setReel(reelIndex - 1));
  $('#reelNext').addEventListener('click', () => setReel(reelIndex + 1));

  const reelToggle = $('#reelToggle');
  function paintReelToggle() {
    reelToggle.innerHTML = `<svg viewBox="0 0 24 24"><use href="#i-${reelPlaying ? 'pause' : 'play'}"/></svg>`;
  }
  reelToggle.addEventListener('click', () => {
    reelPlaying = !reelPlaying;
    paintReelToggle();
  });
  paintReelToggle();

  let reelsVisible = false;
  new IntersectionObserver(es => { es.forEach(e => { reelsVisible = e.isIntersecting; }); },
    { threshold: 0.25 }).observe(document.querySelector('#reels'));

  if (!reduce) {
    reelTimer = setInterval(() => {
      if (!reelPlaying || !reelsVisible || document.hidden || reelModal.classList.contains('open')) return;
      reelProgress += 1.6;
      if (reelProgress >= 100) { reelProgress = 0; setReel((reelIndex + 1) % REELS.length); return; }
      const bar = reelCards[reelIndex].querySelector('.reel-progress i');
      if (bar) bar.style.width = reelProgress + '%';
    }, 120);
  }

  const reelModal = $('#reelModal');
  const reelVideo = $('#reelVideo');
  arc.addEventListener('click', e => {
    const card = e.target.closest('.reel-card');
    if (!card) return;
    const i = Number(card.dataset.i);
    if (i !== reelIndex) { setReel(i); return; }
    const r = REELS[i];
    $('#reelModalFabric').textContent = r.fabric;
    $('#reelModalTitle').textContent = r.title;
    $('#reelModalPlace').textContent = r.place;
    reelVideo.src = r.video;
    reelModal.classList.add('open');
    reelModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    reelVideo.play().catch(() => {});
  });
  function closeReel() {
    reelVideo.pause();
    reelVideo.removeAttribute('src');
    reelVideo.load();
    reelModal.classList.remove('open');
    reelModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
  }
  $('#reelClose').addEventListener('click', closeReel);
  reelModal.addEventListener('click', e => { if (e.target === reelModal) closeReel(); });

  /* ---------------- bridal ---------------- */
  const bArc = $('#bridalArc');
  bArc.innerHTML = BRIDAL.map((b, i) => `
    <div class="bridal-card" data-i="${i}">
      <img src="${b.img}" alt="${b.name}" loading="lazy" />
      ${b.disc ? `<span class="disc">${b.disc}</span>` : ''}
    </div>`).join('');
  const bCards = $$('.bridal-card');
  let bridalIndex = 1;

  function paintBridal() {
    bCards.forEach((card, i) => {
      const o = i - bridalIndex;
      const a = Math.abs(o);
      card.style.transform = `translateX(${o * 170}px) rotateY(${-o * 15}deg) translateY(${a * 22}px) translateY(var(--py,0px)) scale(${1 - a * 0.055})`;
      card.style.opacity = a > 3 ? 0 : 1 - a * 0.15;
      card.style.zIndex = 20 - a;
      card.classList.toggle('is-center', o === 0);
    });
    const b = BRIDAL[bridalIndex];
    $('#bridalName').textContent = b.name;
    $('#bridalMeta').textContent = b.meta;
    $('#bridalPrice').textContent = inr(b.price);
    $('#bridalHeart').classList.toggle('on', isWished('bridal-' + b.name));
  }
  function setBridal(i) {
    bridalIndex = (i + BRIDAL.length) % BRIDAL.length;
    paintBridal();
  }
  $('#bridalPrev').addEventListener('click', () => setBridal(bridalIndex - 1));
  $('#bridalNext').addEventListener('click', () => setBridal(bridalIndex + 1));
  bCards.forEach((c, i) => c.addEventListener('click', () => setBridal(i)));
  $('#bridalAdd').addEventListener('click', () => {
    const b = BRIDAL[bridalIndex];
    addToBag({ id: 'bridal-' + b.name, name: b.name, price: b.price, img: b.img });
  });
  $('#bridalHeart').addEventListener('click', () => {
    const b = BRIDAL[bridalIndex];
    toggleWish({ id: 'bridal-' + b.name, name: b.name, price: b.price, img: b.img });
    syncHearts();
  });

  /* ---------------- keyboard ---------------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (detail.classList.contains('open')) closeDetail();
      else if (reelModal.classList.contains('open')) closeReel();
      else closeDrawers();
      return;
    }
    if (detail.classList.contains('open')) {
      if (e.key === 'ArrowLeft') stepDetail(-1);
      if (e.key === 'ArrowRight') stepDetail(1);
    }
  });

  /* ---------------- boot ---------------- */
  renderBag(); renderWish();
  setLook(0, false);
  paintReels();
  paintBridal();
  syncHearts();
  setTimeout(() => setLook(lookIndex, false), 250);
})();
