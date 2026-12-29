/* The moving wall of ads. Used by the homepage and /ads/.
   Rows: <div class="aw" data-ad-wall data-films></div>   Two drifting columns: <div data-ad-columns></div>
   To add an ad: put <slug>.mp4, <slug>.jpg and <slug>-prev.mp4 in work/ads/, a 440px tall <slug>.webp in work/t/,
   add one line to ADS and its key to a row in ROWS. */
(function () {
  const A = '/work/ads/', W = '/work/', T = '/work/t/';
  const N = (s, ratio, label, rank) => ({ prev: A + s + '-prev.mp4?v=2', poster: T + s + '.webp', full: A + s + '.mp4', ratio, label, rank });
  const O = (s, ratio, label, rank) => ({ prev: W + 'prev-' + s + '.mp4', poster: T + s + '.webp', full: W + s + '.mp4', ratio, label, rank });
  const F = (s, label) => ({ prev: W + 'films/prev-' + s + '.mp4', poster: T + s + '.webp', full: W + 'films/' + s + '.mp4', ratio: 'r169', label });
  const ADS = {
    coke: O('coke-viral', 'r43', 'Fan-made Coke ad, 5M views', 1),
    boteroCarpet: N('botero-carpet', 'r916', 'Golf carts, red carpet', 2),
    lgHoliday: N('lg-holiday', 'r916', 'Apparel, claymation story', 3),
    peakElf: N('peak-elf', 'r169', 'Holiday lighting, animated', 4),
    neuro: N('neuro-sloth', 'r916', 'Gum song ad, our own idea', 5),
    vfxRig: N('vfx-rig', 'r916', 'Film-set VFX', 6),
    lgHill: N('lg-overthehill', 'r916', 'Apparel, country song ad', 7),
    bearFlame: N('bear-flame', 'r169', 'Festival mascot', 8),
    sho1: O('sho-1', 'r916', 'Restaurant, cinematic', 9),
    steakhouseTasting: O('steakhouse-tasting', 'r916', 'Restaurant, tasting menu swoop-in'),
    chichiPack: N('chichi-pack', 'r916', 'Snack brand, product', 10),
    lgMike: N('lg-mikewaslate', 'r916', 'Apparel, claymation', 11),
    artistCut: N('artist-cut', 'r11', 'Barbershop, in the chair', 12),
    vfxHouse: N('vfx-house', 'r916', 'Film-set VFX'),
    boteroDetail: N('botero-detail', 'r916', 'Golf carts, product detail'),
    boteroAvatar: N('botero-avatar', 'r916', 'Golf carts, 3D character'),
    perfume: N('perfume', 'r916', 'Fragrance, product'),
    peakWindow: N('peak-window', 'r169', 'Holiday lighting, story'),
    peakTalk: N('peak-talk', 'r916', 'Holiday lighting, spokesperson'),
    relHost: N('relentless-host', 'r916', 'Barbershop, cartoon host'),
    relTour: N('relentless-tour', 'r169', 'Barbershop, shop tour'),
    artistChairs: N('artist-chairs', 'r916', 'Barbershop, brand reveal'),
    bearDance: N('bear-dance', 'r169', 'Festival mascot'),
    bearDream: N('bear-dream', 'r169', 'Festival, sponsor ad'),
    bearBaklava: N('bear-baklava', 'r11', 'Festival, sponsor ad'),
    bearSalad: N('bear-salad', 'r11', 'Festival mascot'),
    chichiOats: N('chichi-oats', 'r916', 'Snack brand, UGC style'),
    golf4: O('golf-4', 'r169', 'Golf carts, cinematic'),
    golf5: O('golf-5', 'r169', 'Golf carts, impossible scene'),
    artist2: O('artist-2', 'r169', 'Barbershop, brand ad'),
    artist3: O('artist-3', 'r916', 'Barbershop, vertical'),
    shoJuly1: O('sho-july-1', 'r11', 'Restaurant, monthly refresh'),
    shoJuly2: O('sho-july-2', 'r916', 'Restaurant, monthly refresh'),
    lincoln2: O('lincoln-2', 'r11', 'Furniture, lifestyle'),
    lincoln7: O('lincoln-7', 'r916', 'Furniture, vertical'),
    lincoln8: O('lincoln-8', 'r169', 'Furniture, lifestyle'),
    lincoln11: O('lincoln-11', 'r11', 'Furniture, product'),
    gracie5: O('gracie-5', 'r169', 'Furniture, lifestyle'),
    eva2: O('eva-2', 'r169', 'Furniture, lifestyle'),
    osHeist: N('osos-heist', 'r916', 'Furniture, comedy price ad'),
    osGolden: N('osos-golden', 'r169', 'Furniture, golden hour story'),
    osDinner: N('osos-dinner', 'r916', 'Furniture, dinner party'),
    osFabric: N('osos-fabric', 'r43', 'Furniture, fabric close-up'),
    osSummer: N('osos-summer', 'r916', 'Furniture, summer sale'),
    osParty: N('osos-party', 'r11', 'Furniture, backyard party'),
    osDelivery: N('osos-delivery', 'r11', 'Furniture, same-day delivery'),
    osSunset: N('osos-sunset', 'r43', 'Furniture, sunset product'),
    osUgc: N('osos-ugc', 'r916', 'Furniture, selfie UGC'),
    osCamera: N('osos-camera', 'r11', 'Furniture, lifestyle'),
    osLounge: N('osos-lounge', 'r916', 'Furniture, lounge UGC'),
    osStudio: N('osos-studio', 'r11', 'Furniture, studio detail'),
    film1: F('musky-1', 'Short film, lake monster'),
    film3: F('musky-3', 'Short film, lake monster'),
    film5: F('musky-5', 'Short film, lake monster')
  };
  // Best work leads each row. The same client never sits side by side.
  const ROWS = [
    ['coke', 'steakhouseTasting', 'lgHoliday', 'osHeist', 'vfxRig', 'chichiPack', 'osGolden', 'artistCut', 'boteroDetail', 'lincoln8', 'peakTalk', 'bearDream', 'osDinner', 'shoJuly2', 'perfume', 'gracie5', 'relHost', 'osFabric'],
    ['boteroCarpet', 'peakElf', 'osSummer', 'lgHill', 'sho1', 'osParty', 'bearBaklava', 'vfxHouse', 'artist2', 'lincoln7', 'golf5', 'osDelivery', 'chichiOats', 'osSunset', 'shoJuly1', 'eva2'],
    ['neuro', 'bearFlame', 'osUgc', 'lgMike', 'golf4', 'osCamera', 'relTour', 'artist3', 'lincoln11', 'peakWindow', 'boteroAvatar', 'bearSalad', 'lincoln2', 'bearDance', 'osLounge', 'artistChairs', 'osStudio']
  ];
  const HERO = [['boteroCarpet', 'lgHoliday', 'sho1', 'vfxRig', 'chichiPack', 'artistCut'], ['neuro', 'coke', 'lgHill', 'bearBaklava', 'peakTalk', 'lincoln11']];
  const RATIO = { r916: 9 / 16, r11: 1, r169: 16 / 9, r43: 4 / 3 };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const light = still || (navigator.connection && navigator.connection.saveData);

  const css = `
.aw{--h:236px;--g:14px;display:grid;gap:var(--g);overflow:hidden}
.aw-row{overflow:hidden;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
.aw-row.drag{cursor:grabbing}
.aw-track{display:flex;gap:var(--g);width:max-content;will-change:transform}
.aw-t{position:relative;flex:none;display:block;height:var(--h);aspect-ratio:var(--r);padding:0;border:0;border-radius:12px;overflow:hidden;background:#1b1a19;color:#fff;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.aw-t video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.aw-t::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(10,6,4,.72),rgba(10,6,4,0) 42%);pointer-events:none}
.aw-t span{position:absolute;z-index:1;left:12px;right:12px;bottom:10px;font-size:13px;line-height:1.3;text-align:left;pointer-events:none}
.aw-t i{position:absolute;z-index:1;top:50%;left:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#f95b3d;opacity:0;transform:scale(.7);transition:opacity .2s,transform .35s cubic-bezier(.2,.9,.25,1.3);pointer-events:none}
.aw-t i::after{content:"";position:absolute;left:18px;top:14px;border:solid transparent;border-width:9px 0 9px 14px;border-left-color:#fff}
.aw-t:hover i,.aw-t:focus-visible i{opacity:1;transform:none}.aw-t:active i{transform:scale(.9)}
.aw-t:focus-visible{outline:3px solid #f95b3d;outline-offset:-3px}
.awp{border:0;padding:0;background:transparent;color:#fff;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0}
.awp::backdrop{background:rgba(8,6,5,.92)}
.awp[open]{display:grid;place-items:center}
.awp-in{display:grid;gap:16px;justify-items:center;padding:68px 14px 20px}
.awp video{display:block;max-width:min(94vw,1100px);max-height:calc(100dvh - 210px);border-radius:12px;background:#000}
.awp-n{font-size:16px;text-align:center}
.awp-bar{display:flex;gap:10px;align-items:center;justify-content:center}
.awp button,.awp a{font:600 16px/1.2 'IBM Plex Sans',sans-serif;color:#fff;cursor:pointer;text-decoration:none;transition:transform .2s cubic-bezier(.2,.9,.25,1.3),opacity .2s}
.awp button{width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.4);font-size:22px}
.awp a{background:#c93f21;border-radius:8px;padding:15px 22px}
.awp button:hover,.awp a:hover{transform:translateY(-2px)}.awp button:active,.awp a:active{transform:scale(.96)}
.awp button:focus-visible,.awp a:focus-visible{outline:3px solid #fff;outline-offset:3px}
.awp .x{position:fixed;top:12px;right:12px}
@media(max-width:700px){.aw{--h:196px;--g:10px}.aw-t.r169{--r:1.2!important}.aw-t span{left:10px;right:10px;font-size:12px}.aw-t i{opacity:.92;transform:scale(.72)}}
@media(prefers-reduced-motion:reduce){.aw-t i,.awp *{transition:none}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const send = (label) => {
    try { gtag('event', 'view_item', { item_name: label }); } catch (e) {}
    try { fbq('track', 'ViewContent', { content_name: label, content_type: 'ad_example' }); } catch (e) {}
  };

  // Pictures load just before a tile comes into view, video only while it is on screen.
  const near = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const v = e.target; v.poster = v.dataset.poster; near.unobserve(v); }
  }), { rootMargin: '300px 600px' });
  const seen = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (!e.isIntersecting) return v.pause();
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  }), { threshold: .2 });

  function tile(key, copy) {
    const a = ADS[key], b = document.createElement('button');
    b.type = 'button'; b.className = 'aw-t ' + a.ratio; b.dataset.ad = key; b.style.setProperty('--r', RATIO[a.ratio]); b.tabIndex = -1;
    b.setAttribute('aria-label', 'Watch: ' + a.label); if (copy) b.setAttribute('aria-hidden', 'true');
    b.innerHTML = '<video muted loop playsinline preload="none"></video><span></span><i></i>';
    b.children[1].textContent = a.label;
    const v = b.firstChild; v.muted = true; v.dataset.src = a.prev; v.dataset.poster = a.poster;
    near.observe(v); if (!light) seen.observe(v);
    return b;
  }

  // One row: drifts on its own, slows when you point at it, follows your finger when you swipe.
  function makeRow(keys, dir, speed, state) {
    const row = document.createElement('div'), track = document.createElement('div');
    row.className = 'aw-row'; track.className = 'aw-track'; row.appendChild(track);
    [0, 1].forEach(c => keys.forEach(k => track.appendChild(tile(k, c))));
    const first = [...track.children].slice(0, keys.length); first[0].tabIndex = 0;
    let x = 0, w = 1, v = 0, hover = false, focus = false, down = null, moved = false, lastX = 0, lastT = 0, base = dir * speed;
    const measure = () => { w = (track.scrollWidth + parseFloat(getComputedStyle(track).columnGap || 0)) / 2 || 1; };
    const paint = () => { x = ((x % w) + w) % w; track.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0)'; };
    row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    row.addEventListener('pointerleave', () => { hover = false; });
    row.addEventListener('pointerdown', e => { if (e.button) return; down = e.pointerId; moved = false; lastX = e.clientX; lastT = e.timeStamp; row.dataset.sx = e.clientX; v = 0; });
    row.addEventListener('pointermove', e => {
      if (down !== e.pointerId) return;
      if (!moved && Math.abs(e.clientX - row.dataset.sx) > 7) { moved = true; row.classList.add('drag'); try { row.setPointerCapture(down); } catch (_) {} }
      if (!moved) return;
      const dx = lastX - e.clientX, dt = Math.max(1, e.timeStamp - lastT);
      x += dx; v = v * .4 + (dx / dt * 1000) * .6; lastX = e.clientX; lastT = e.timeStamp; paint();
    });
    const up = e => { if (down !== e.pointerId) return; if (e.timeStamp - lastT > 90) v = 0; down = null; row.classList.remove('drag'); };
    row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up);
    row.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    row.addEventListener('dragstart', e => e.preventDefault());
    row.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x += e.deltaX; v = 0; paint(); } }, { passive: false });
    const show = b => { row.scrollLeft = 0; x = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2; v = 0; paint(); };
    row.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { focus = true; show(e.target); } });
    row.addEventListener('focusout', () => { focus = false; });
    row.addEventListener('keydown', e => {
      const i = first.indexOf(document.activeElement), d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (i < 0 || !d) return; e.preventDefault();
      const n = first[(i + d + first.length) % first.length]; first[i].tabIndex = -1; n.tabIndex = 0; n.focus({ preventScroll: true });
    });
    new ResizeObserver(measure).observe(track);
    const fit = () => { measure(); x = 0; paint(); };
    const step = dt => {
      if (down !== null) return;
      const want = still || state.paused || focus || hover ? 0 : base;
      v += (want - v) * Math.min(1, dt * (Math.abs(v) > speed * 2 ? 2.6 : 4));
      if (Math.abs(v) > .2) { x += v * dt; paint(); }
    };
    return { row, fit, step };
  }

  function wall(el) {
    const state = { paused: still }; let rows = [], phone = null, on = false, last = 0;
    const films = el.hasAttribute('data-films');
    const build = () => {
      const p = innerWidth <= 700; if (p === phone) return; phone = p; el.textContent = '';
      let list = ROWS.map(r => r.slice()); if (films) { list[0].splice(5, 0, 'film1'); list[1].splice(8, 0, 'film3'); list[2].splice(3, 0, 'film5'); }
      // On a phone the third row is woven into the first two, so every ad is still there.
      if (p) { const extra = list.pop(); list.forEach((r, n) => extra.filter((_, i) => i % 2 === n).forEach((k, i) => r.splice(2 + i * 3, 0, k))); }
      rows = list.map((keys, i) => { const r = makeRow(keys, i % 2 ? -1 : 1, p ? 26 : [34, 26, 30][i], state); el.appendChild(r.row); r.fit(); return r; });
    };
    build(); addEventListener('resize', build);
    const loop = t => { if (!on) return; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; rows.forEach(r => r.step(dt)); requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(loop); } }, { rootMargin: '100px' }).observe(el);
    const btn = document.querySelector('[data-ad-pause]');
    if (btn) {
      const lab = () => { btn.textContent = state.paused ? 'Play the wall' : 'Pause the wall'; };
      if (still) btn.hidden = true; lab();
      btn.addEventListener('click', () => { state.paused = !state.paused; lab(); });
    }
  }

  function columns(el) {
    HERO.forEach((list, i) => {
      const col = document.createElement('div'); col.className = 'wall-col' + (i ? ' down' : '');
      [0, 1].forEach(c => list.forEach((k, n) => { const t = tile(k, c); if (!c) t.tabIndex = 0; t.style.height = 'auto'; col.appendChild(t); }));
      el.appendChild(col);
    });
  }

  // Tap an ad: the full version, with sound.
  const dlg = document.createElement('dialog'); dlg.className = 'awp'; dlg.setAttribute('aria-label', 'Ad player');
  dlg.innerHTML = '<div class="awp-in"><video controls playsinline></video><p class="awp-n"></p><div class="awp-bar"><button type="button" aria-label="Previous ad">\u2039</button><a href="#claim">Get my first ad free</a><button type="button" aria-label="Next ad">\u203a</button></div></div><button type="button" class="x" aria-label="Close">\u00d7</button>';
  document.body.appendChild(dlg);
  const pv = dlg.querySelector('video'), pn = dlg.querySelector('.awp-n'), order = [];
  for (let i = 0; i < 18; i++) ROWS.forEach(r => r[i] && order.push(r[i])); order.push('film1', 'film3', 'film5');
  let at = 0;
  const play = key => { const a = ADS[key]; at = order.indexOf(key); pv.style.aspectRatio = RATIO[a.ratio]; pv.style.width = 'min(94vw,1100px,calc((100dvh - 210px)*' + RATIO[a.ratio] + '))'; pv.poster = a.poster; pv.src = a.full; pn.textContent = a.label; pv.play().catch(() => {}); send(a.label); };
  const go = d => play(order[(at + d + order.length) % order.length]);
  const close = () => { if (dlg.open) dlg.close(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-ad]'); if (b && ADS[b.dataset.ad]) { dlg.showModal(); play(b.dataset.ad); } });
  const [prev, next] = dlg.querySelectorAll('.awp-bar button'); prev.onclick = () => go(-1); next.onclick = () => go(1);
  dlg.querySelector('.x').onclick = close; dlg.querySelector('a').addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.className === 'awp-in') close(); });
  dlg.addEventListener('keydown', e => { if (e.target !== pv) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); } });
  dlg.addEventListener('close', () => { pv.pause(); pv.removeAttribute('src'); pv.load(); });

  document.querySelectorAll('[data-ad-wall]').forEach(wall);
  document.querySelectorAll('[data-ad-columns]').forEach(columns);
})();
