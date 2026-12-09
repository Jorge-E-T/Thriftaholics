/* =========================================================
   Joy: share cards for social media, seasonal touches,
   monthly-goal celebrations & streaks, smart price suggestions,
   and "What's new" after updates.
   ========================================================= */
(function () {
  'use strict';
  const X = window.Ext, esc = X.esc;
  const T = () => window.TA;
  const S = () => window.TA.S();
  const m0 = (v) => U.money(Math.round(+v || 0)).replace(/\.00$/, '');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================
     SHARE CARDS (Instagram / Facebook / Stories)
     ===================================================== */
  const loadImg = (src) => new Promise((res) => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function cover(ctx, img, x, y, w, h) {
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), sw = w / s, sh = h / s;
    ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
  }
  function fitText(ctx, text, maxW, size, weight, family, minSize = 28) {
    let s = size; do { ctx.font = `${weight} ${s}px ${family}`; if (ctx.measureText(text).width <= maxW) return s; s -= 2; } while (s > minSize);
    return s;
  }
  function wrap(ctx, text, maxW, maxLines) {
    const words = String(text).split(/\s+/); const lines = []; let line = '';
    words.forEach((w) => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…'; }
    return lines;
  }
  async function drawCard(it, { kind = 'sale', format = 'post' } = {}) {
    const t = T();
    const W = 1080, H = format === 'story' ? 1920 : 1350;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    try { await Promise.race([document.fonts.load('64px Pacifico'), new Promise((r) => setTimeout(r, 1200))]); } catch (_) { /* fall back to the default font */ }
    const fam = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    const full = X.photoFiles ? (await X.photoFiles(it))[0] : null;
    const photo = await loadImg((full && full.data) || t.thumbOf(it));
    const logo = await loadImg((t.state.logo && t.state.logo.dataURL) || 'icons/brand-mark.png');
    const sold = kind === 'sold';
    // background
    c.fillStyle = '#f6f1e7'; c.fillRect(0, 0, W, H);
    const photoH = format === 'story' ? 1240 : 830;
    if (photo) cover(c, photo, 0, 0, W, photoH); else { const g = c.createLinearGradient(0, 0, W, photoH); g.addColorStop(0, '#2a7a70'); g.addColorStop(1, '#164e47'); c.fillStyle = g; c.fillRect(0, 0, W, photoH); c.font = `200px ${fam}`; c.textAlign = 'center'; c.fillText('👗', W / 2, photoH / 2 + 70); }
    // soft fade into the panel
    const fade = c.createLinearGradient(0, photoH - 220, 0, photoH); fade.addColorStop(0, 'rgba(22,78,71,0)'); fade.addColorStop(1, 'rgba(22,78,71,.55)'); c.fillStyle = fade; c.fillRect(0, photoH - 220, W, 220);
    // panel
    c.fillStyle = '#164e47'; c.fillRect(0, photoH, W, H - photoH);
    c.fillStyle = '#e7b84f'; c.fillRect(0, photoH, W, 12);
    // logo badge
    if (logo) { c.save(); c.beginPath(); c.arc(110, 110, 74, 0, Math.PI * 2); c.fillStyle = '#fff8ec'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#e7b84f'; c.stroke(); c.clip(); cover(c, logo, 36, 36, 148, 148); c.restore(); }
    // sold ribbon / price tag
    if (sold) {
      c.save(); c.translate(W - 210, 150); c.rotate(Math.PI / 4);
      c.fillStyle = '#c2413b'; c.fillRect(-330, -58, 660, 116);
      c.fillStyle = '#fff'; c.font = `900 64px ${fam}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SOLD', 0, 4); c.restore();
    } else if (it.sellingPrice != null) {
      const txt = U.money(it.sellingPrice).replace(/\.00$/, '');
      c.font = `900 72px ${fam}`; const tw = c.measureText(txt).width + 70;
      rr(c, W - tw - 40, 50, tw, 120, 60); c.fillStyle = '#e7b84f'; c.fill();
      c.fillStyle = '#2a1f05'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W - tw / 2 - 40, 114);
    }
    // text block — measured first so it sits nicely in the panel
    const pad = 70, maxW = W - pad * 2, panelTop = photoH + 12, footH = 96;
    const kicker = sold ? 'Just sold!' : (Calc.daysActive(it) !== null && Calc.daysActive(it) > 30 ? 'Still available' : 'New in the shop');
    c.font = `800 60px ${fam}`; const lines = wrap(c, it.name || 'Thrift find', maxW, 2);
    const chips = [it.brand, it.size ? 'Size ' + it.size : '', it.condition, it.color].filter(Boolean).slice(0, 4);
    const blockH = 70 + lines.length * 70 + (chips.length ? 92 : 0);
    let y = panelTop + Math.max(40, (H - panelTop - footH - blockH) / 2) + 58;
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#e7b84f'; c.font = `400 ${fitText(c, kicker, maxW, 62, 400, 'Pacifico')}px Pacifico`; c.fillText(kicker, pad, y);
    c.fillStyle = '#fff8ec'; c.font = `800 60px ${fam}`;
    lines.forEach((l) => { y += 72; c.fillText(l, pad, y); });
    if (chips.length) {
      y += 32; let x = pad; c.font = `700 34px ${fam}`;
      chips.forEach((ch) => { const w = c.measureText(ch).width + 44; if (x + w > W - pad) return; rr(c, x, y, w, 62, 31); c.fillStyle = 'rgba(255,248,236,.14)'; c.fill(); c.fillStyle = '#fff8ec'; c.fillText(ch, x + 22, y + 43); x += w + 14; });
    }
    // footer: shop link on the left, company wordmark on the right
    c.fillStyle = 'rgba(255,248,236,.12)'; c.fillRect(pad, H - footH, maxW, 2);
    const shop = (S().socialHandle || '') || String(S().shopUrl || '').replace(/^https?:\/\/(www\.)?/, '');
    const company = S().companyName || 'Thriftaholics';
    c.font = `400 40px Pacifico`; const cw = c.measureText(company).width;
    c.fillStyle = '#e7b84f'; c.textAlign = 'right'; c.fillText(company, W - pad, H - 34);
    const live = T().uniq((it.listings || []).filter((l) => l.status === 'active').map((l) => T().platformLabel(l.platform))).slice(0, 3);
    let foot = sold ? `Thanks for shopping secondhand 💚${shop ? '  ·  ' + shop : ''}` : [shop ? 'Shop ' + shop : '', live.length ? 'on ' + live.join(', ') : ''].filter(Boolean).join('  ·  ');
    c.textAlign = 'left'; c.fillStyle = 'rgba(255,248,236,.8)'; c.font = `600 30px ${fam}`;
    const room = maxW - cw - 30;
    while (foot && c.measureText(foot).width > room) foot = foot.slice(0, -2).trimEnd() + '…';
    if (foot) c.fillText(foot.replace(/……$/, '…'), pad, H - 38);
    return cv;
  }
  async function shareCard(itemId) {
    const it = T().findItem(itemId); if (!it) return;
    let kind = Calc.isSold(it) ? 'sold' : 'sale', format = 'post', blob = null, url = '';
    const body = document.createElement('div');
    body.innerHTML = `<div class="sc-wrap"><div class="sc-prev"><div class="skel sc-skel"></div></div>
      <div class="sc-tools"><div class="ped-g"><span>Card</span><div class="seg" data-k="kind"><button type="button" data-v="sale">For sale</button><button type="button" data-v="sold">Just sold!</button></div></div>
        <div class="ped-g"><span>Size</span><div class="seg" data-k="format"><button type="button" data-v="post">Post (4:5)</button><button type="button" data-v="story">Story (9:16)</button></div></div>
        <p class="small muted">Uses the cover photo, your logo and shop link (Settings → Labels). Share it straight to Instagram, Facebook or Messages, or save it.</p>
        <div class="btn-row"><button type="button" class="btn btn-primary" data-sc="share">📤 Share</button><button type="button" class="btn" data-sc="save">⬇ Save image</button></div></div></div>`;
    let token = 0;
    const draw = async () => {
      const my = ++token;
      body.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b.dataset.v === (b.parentElement.dataset.k === 'kind' ? kind : format)));
      const prev = body.querySelector('.sc-prev'); prev.innerHTML = '<div class="skel sc-skel"></div>';
      const cv = await drawCard(it, { kind, format });
      if (my !== token) return; // a newer choice is already drawing
      blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
      if (my !== token) return;
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
      prev.innerHTML = `<img src="${url}" alt="Share card preview" class="${format}">`;
      X.lastShareCard = cv;
    };
    const fname = () => `${U.slug(it.sku || it.name || 'item')}-${kind === 'sold' ? 'sold' : 'for-sale'}-${format}.png`;
    body.addEventListener('click', async (e) => {
      const sb = e.target.closest('.seg button'); if (sb) { if (sb.parentElement.dataset.k === 'kind') kind = sb.dataset.v; else format = sb.dataset.v; draw(); return; }
      const a = e.target.closest('[data-sc]'); if (!a || !blob) return;
      if (a.dataset.sc === 'save') { const l = document.createElement('a'); l.href = url; l.download = fname(); document.body.appendChild(l); l.click(); l.remove(); return; }
      const file = new File([blob], fname(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: it.name, text: [it.name, S().shopUrl].filter(Boolean).join(' — ') }); } catch (_) { /* cancelled */ } }
      else { U.toast('Sharing isn’t available here — saved the image instead', ''); a.parentElement.querySelector('[data-sc=save]').click(); }
    });
    draw();
    await U.modal({ title: `Share card — ${it.name}`, wide: true, body, buttons: [{ label: 'Done', value: null, cls: 'btn-ghost' }] });
    if (url) URL.revokeObjectURL(url);
  }
  X.shareCard = shareCard;
  X.drawCard = drawCard;
  X.on('sheetAction', (go, it) => { if (go === 'share') { shareCard(it.id); return true; } return false; });

  /* =====================================================
     SEASONAL TOUCHES (in the header only, can be turned off)
     ===================================================== */
  const SKEY = 'thrift-season';
  const seasonOn = () => { try { return localStorage.getItem(SKEY) !== 'off'; } catch (_) { return true; } };
  const HKEY = 'thrift-holiday';
  const holidayOn = () => { try { return localStorage.getItem(HKEY) !== 'off'; } catch (_) { return true; } };
  function season(d = new Date()) {
    const m = d.getMonth() + 1, day = d.getDate(), md = m * 100 + day;
    if (md >= 1201 || md <= 228) return { k: 'snow', name: 'Winter snow', icons: ['❄', '❅', '✻'], colors: ['#ffffff', '#e6f2ff', '#d8ecff'] };
    if (md >= 320 && md <= 531) return { k: 'petals', name: 'Spring petals', icons: ['❀', '✿'], colors: ['#ffd1dc', '#fff0f5', '#ffe4a8'] };
    if (md >= 621 && md <= 831) return { k: 'sun', name: 'Summer sparkles', icons: ['✦', '·', '✧'], colors: ['#ffe9a8', '#ffffff', '#ffd27a'] };
    if (md >= 923 && md <= 1130) return { k: 'leaves', name: 'Autumn leaves', icons: ['🍂', '🍁'], colors: [] };
    return null;
  }
  /* Holidays: each has a date and a window of days before/after when its decorations show.
     When two overlap, the one closest to today wins (a tie goes to the one still coming). */
  const nthDow = (y, mo, dow, n) => { const d = new Date(y, mo - 1, 1); const add = (dow - d.getDay() + 7) % 7; return new Date(y, mo - 1, 1 + add + (n - 1) * 7); };
  const lastDow = (y, mo, dow) => { const d = new Date(y, mo, 0); return new Date(y, mo - 1, d.getDate() - ((d.getDay() - dow + 7) % 7)); };
  function easter(y) { // Anonymous Gregorian algorithm
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  const HOLIDAYS = [
    { k: 'newyear', name: 'New Year', date: (y) => new Date(y, 0, 1), before: 2, after: 1, icons: ['🎉', '🎊', '✨', '🥂'] },
    { k: 'valentine', name: 'Valentine’s Day', date: (y) => new Date(y, 1, 14), before: 7, after: 0, icons: ['💕', '💖', '♥'], colors: ['#ff8fa3'] },
    { k: 'stpat', name: 'St. Patrick’s Day', date: (y) => new Date(y, 2, 17), before: 4, after: 0, icons: ['☘️', '🍀'] },
    { k: 'easter', name: 'Easter', date: easter, before: 6, after: 1, icons: ['🥚', '🐣', '🌷', '🐰'] },
    { k: 'mother', name: 'Mother’s Day', date: (y) => nthDow(y, 5, 0, 2), before: 6, after: 0, icons: ['💐', '🌸', '💗'] },
    { k: 'memorial', name: 'Memorial Day', date: (y) => lastDow(y, 5, 1), before: 3, after: 0, icons: ['🎖️', '★', '★'], colors: ['#ffffff', '#ff6b6b', '#8fb8ff'] },
    { k: 'father', name: 'Father’s Day', date: (y) => nthDow(y, 6, 0, 3), before: 6, after: 0, icons: ['👔', '🧢', '⭐'] },
    { k: 'july4', name: 'Fourth of July', date: (y) => new Date(y, 6, 4), before: 4, after: 1, icons: ['🎆', '🎇', '★', '★'], colors: ['#ffffff', '#ff6b6b', '#8fb8ff'] },
    { k: 'school', name: 'Back to school', date: (y) => nthDow(y, 9, 1, 1), before: 10, after: 0, icons: ['🎒', '✏️', '📚'] },
    { k: 'halloween', name: 'Halloween', date: (y) => new Date(y, 9, 31), before: 10, after: 0, icons: ['🎃', '👻', '🦇', '🍬'] },
    { k: 'muertos', name: 'Día de los Muertos', date: (y) => new Date(y, 10, 1), before: 0, after: 1, icons: ['🌼', '🕯️', '💀'] },
    { k: 'thanks', name: 'Thanksgiving', date: (y) => nthDow(y, 11, 4, 4), before: 6, after: 0, icons: ['🦃', '🥧', '🌽'] },
    { k: 'shopping', name: 'Black Friday to Cyber Monday', date: (y) => { const t = nthDow(y, 11, 4, 4); return new Date(y, 10, t.getDate() + 2); }, before: 1, after: 2, icons: ['🛍️', '🏷️', '💸', '🛒'] },
    { k: 'christmas', name: 'Christmas', date: (y) => new Date(y, 11, 25), before: 14, after: 1, icons: ['🎄', '🎁', '⭐', '🔔'] },
    { k: 'nye', name: 'New Year', date: (y) => new Date(y + 1, 0, 1), before: 4, after: -1, icons: ['🎉', '🎊', '✨', '🥂'] },
  ];
  const dayNo = (d) => Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5);
  function holiday(d = new Date()) {
    const today = dayNo(d); let best = null;
    for (const h of HOLIDAYS) for (const y of [d.getFullYear() - 1, d.getFullYear()]) {
      const diff = dayNo(h.date(y)) - today; // >0 coming, <0 just passed
      if (diff > h.before || -diff > h.after) continue;
      const score = Math.abs(diff) * 2 + (diff < 0 ? 1 : 0);
      if (!best || score < best.score) best = { ...h, colors: h.colors || [], diff, score };
    }
    return best;
  }
  X.season = season; X.holiday = holiday;
  let seasonRaf = 0, seasonDay = '', seasonVis = null, seasonResize = null;
  function startSeason(at) {
    stopSeason();
    const d = at || new Date();
    seasonDay = d.toDateString();
    const sn = seasonOn() ? season(d) : null, hd = holidayOn() ? holiday(d) : null;
    const bar = document.querySelector('.topbar');
    if ((!sn && !hd) || reduced() || !bar) return;
    // with a holiday on, about half of the floating bits are holiday ones
    const sets = [sn, hd].filter(Boolean);
    const cv = document.createElement('canvas'); cv.className = 'season-fx'; cv.setAttribute('aria-hidden', 'true');
    cv.dataset.season = sn ? sn.k : ''; cv.dataset.holiday = hd ? hd.k : '';
    bar.appendChild(cv);
    const ctx = cv.getContext('2d'); const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => { cv.width = bar.clientWidth * dpr; cv.height = bar.clientHeight * dpr; };
    size(); seasonResize = size; window.addEventListener('resize', size);
    const n = Math.max(8, Math.min(22, Math.round(bar.clientWidth / 60)));
    const P = Array.from({ length: n }, (_, i) => {
      const set = sets.length > 1 ? (i % 2 ? hd : sn) : sets[0];
      return { set, x: Math.random(), y: Math.random(), s: (set === hd ? 0.85 : 0.6) + Math.random() * 0.8, v: 0.08 + Math.random() * 0.12, w: Math.random() * Math.PI * 2, i: Math.floor(Math.random() * set.icons.length), c: set.colors.length ? set.colors[Math.floor(Math.random() * set.colors.length)] : null, r: Math.random() * Math.PI };
    });
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(50, now - last) / 1000; last = now;
      const Wc = cv.width, Hc = cv.height; ctx.clearRect(0, 0, Wc, Hc);
      P.forEach((p) => {
        const k = p.set.k, slow = k === 'sun' || k === 'july4' || k === 'newyear' || k === 'nye';
        p.y += p.v * dt * (slow ? 0.45 : 1); p.w += dt * 1.4; p.r += dt * 0.6;
        if (p.y > 1.15) { p.y = -0.15; p.x = Math.random(); }
        const x = (p.x + Math.sin(p.w) * 0.015) * Wc, y = p.y * Hc;
        ctx.save(); ctx.translate(x, y); ctx.rotate(k === 'leaves' || k === 'petals' ? Math.sin(p.r) * 0.8 : Math.sin(p.r) * 0.25);
        ctx.globalAlpha = slow ? 0.55 + Math.sin(p.w * 2) * 0.35 : 0.8;
        ctx.font = `${Math.round(14 * p.s * dpr)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (p.c) ctx.fillStyle = p.c; ctx.fillText(p.set.icons[p.i], 0, 0); ctx.restore();
      });
      seasonRaf = requestAnimationFrame(tick);
    };
    seasonRaf = requestAnimationFrame(tick);
    seasonVis = () => { if (document.hidden) cancelAnimationFrame(seasonRaf); else if (document.querySelector('.season-fx')) { if (!at && new Date().toDateString() !== seasonDay) { startSeason(); return; } last = performance.now(); seasonRaf = requestAnimationFrame(tick); } };
    document.addEventListener('visibilitychange', seasonVis);
  }
  // a new day can bring a new holiday: check once an hour while the app stays open
  setInterval(() => { if (seasonDay && new Date().toDateString() !== seasonDay && document.querySelector('.season-fx, .topbar')) startSeason(); }, 3600e3);
  function stopSeason() {
    cancelAnimationFrame(seasonRaf); document.querySelectorAll('.season-fx').forEach((c) => c.remove());
    if (seasonVis) document.removeEventListener('visibilitychange', seasonVis);
    if (seasonResize) window.removeEventListener('resize', seasonResize);
    seasonVis = seasonResize = null;
  }
  X.seasonPreview = (date) => startSeason(date ? new Date(date) : undefined);
  function renderSeasonSetting() {
    const anchor = document.getElementById('setShowName'); if (!anchor || document.getElementById('setSeason')) return;
    const sn = season(), hd = holiday();
    const when = (h) => (h.diff > 1 ? `in ${h.diff} days` : h.diff === 1 ? 'tomorrow' : h.diff === 0 ? 'today' : 'just passed');
    const lab = document.createElement('label'); lab.className = 'check';
    lab.innerHTML = `<input type="checkbox" id="setSeason" ${seasonOn() ? 'checked' : ''}> ✨ Seasonal touches in the header <span class="muted small">${sn ? `(now: ${sn.name})` : '(snow in winter, petals in spring, leaves in fall…)'}</span>`;
    const lab2 = document.createElement('label'); lab2.className = 'check';
    lab2.innerHTML = `<input type="checkbox" id="setHoliday" ${holidayOn() ? 'checked' : ''}> 🎉 Holiday touches in the header <span class="muted small">${hd ? `(now: ${esc(hd.name)} ${hd.icons[0]} — ${when(hd)})` : '(pumpkins for Halloween, trees for Christmas… shown in the days before each holiday)'}</span>`;
    anchor.closest('label').insertAdjacentElement('afterend', lab);
    lab.insertAdjacentElement('afterend', lab2);
    lab.querySelector('input').addEventListener('change', (e) => { try { localStorage.setItem(SKEY, e.target.checked ? 'on' : 'off'); } catch (_) { /* ignore */ } startSeason(); });
    lab2.querySelector('input').addEventListener('change', (e) => { try { localStorage.setItem(HKEY, e.target.checked ? 'on' : 'off'); } catch (_) { /* ignore */ } startSeason(); });
  }

  /* =====================================================
     MONTHLY GOALS: celebration + streaks
     ===================================================== */
  const GOALS = [['sales', 'sales', (m) => m.gross, (v) => m0(v)], ['profit', 'profit', (m) => m.netProfit, (v) => m0(v)], ['items', 'items-sold', (m) => m.soldCount, (v) => U.int(v)]];
  const ym = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  function monthMetrics(d) {
    const t = T(); const y = d.getFullYear(), mo = d.getMonth();
    const from = `${y}-${String(mo + 1).padStart(2, '0')}-01`, to = `${y}-${String(mo + 1).padStart(2, '0')}-${String(new Date(y, mo + 1, 0).getDate()).padStart(2, '0')}`;
    return Calc.metrics(t.state.items, t.state.expenses, S(), from, to, t.state.mileage);
  }
  function streak(key) {
    const g = (S().goals || {})[key]; if (!g) return 0;
    const get = GOALS.find((x) => x[0] === key)[2];
    const d = new Date(); d.setDate(1); let n = 0;
    if (get(monthMetrics(d)) < g) d.setMonth(d.getMonth() - 1); // this month isn't done yet — count from last month
    for (let i = 0; i < 60; i++) { if (get(monthMetrics(d)) >= g) { n++; d.setMonth(d.getMonth() - 1); } else break; }
    return n;
  }
  X.goalStreak = streak;
  let goalTimer = 0;
  function checkGoals(quiet) {
    if (!Store.unlocked) return;
    const g = S().goals || {}; if (!g.sales && !g.profit && !g.items) return;
    const now = new Date(), m = monthMetrics(now), hits = (S().goalHits ||= {}); const fresh = [];
    GOALS.forEach(([k, label, get, fmt]) => { const key = `${ym(now)}:${k}`; if (g[k] && get(m) >= g[k] && !hits[key]) { hits[key] = U.todayISO(); fresh.push({ k, label, v: fmt(get(m)), goal: fmt(g[k]) }); } });
    if (!fresh.length) return;
    const keys = Object.keys(hits).sort(); while (keys.length > 72) delete hits[keys.shift()];
    T().saveSettings();
    if (quiet) return;
    setTimeout(() => goalParty(fresh), 1800);
  }
  function goalParty(list) {
    const g = list[0]; const st = streak(g.k);
    const month = new Date().toLocaleDateString(undefined, { month: 'long' });
    const el = document.createElement('div'); el.className = 'ms-pop goal-pop';
    el.innerHTML = `<div class="ms-card"><div class="ms-badge">🎯</div><div class="ms-kick">${esc(month)} goal reached</div><div class="ms-t">${esc(g.v)} ${g.k === 'items' ? 'items sold' : g.k}</div><div class="ms-more">Your goal was ${esc(g.goal)}${st > 1 ? ` · 🔥 ${st} months in a row!` : ''}</div>${list.length > 1 ? `<div class="ms-more">+ ${list.length - 1} more goal${list.length > 2 ? 's' : ''} hit</div>` : ''}</div>
      ${Array.from({ length: 40 }, (_, i) => `<i class="cf" style="--x:${Math.random() * 100}vw;--d:${0.5 + Math.random() * 1.4}s;--r:${Math.random() * 720 - 360}deg;--c:${['#e7b84f', '#2a7a70', '#c2413b', '#6b6fa8', '#2f8a57', '#ff8fa3'][i % 6]}"></i>`).join('')}`;
    document.body.appendChild(el);
    el.addEventListener('click', () => el.remove());
    setTimeout(() => el.classList.add('out'), 4200); setTimeout(() => el.remove(), 4800);
  }
  X.goalParty = goalParty;
  // a streak line on the goals card
  X.on('dashboard', () => {
    const card = document.querySelector('#goalsCard .card.goals:not(.goals-empty)'); if (!card) return;
    const parts = GOALS.map(([k, label]) => { const n = streak(k); return n >= 2 ? `🔥 ${label} goal ${n} months in a row` : ''; }).filter(Boolean);
    const now = new Date(), hits = S().goalHits || {};
    const done = GOALS.filter(([k]) => hits[`${ym(now)}:${k}`]).map(([, l]) => l);
    if (parts.length || done.length) card.insertAdjacentHTML('beforeend', `<div class="goal-streak">${done.length ? `<span class="gs-done">✓ ${esc(done.join(' & '))} goal${done.length > 1 ? 's' : ''} reached this month</span>` : ''}${parts.map((p) => `<span>${esc(p)}</span>`).join('')}</div>`);
  });
  X.on('commit', (kind) => { if (kind !== 'items' && kind !== 'expenses') return; clearTimeout(goalTimer); goalTimer = setTimeout(() => checkGoals(false), 500); });

  /* =====================================================
     SMART PRICE SUGGESTIONS (from your own sales)
     ===================================================== */
  const low = (s) => String(s || '').trim().toLowerCase();
  function priceSuggest(it) {
    const sold = T().state.items.filter((i) => Calc.isSold(i) && i.id !== it.id && +i.sellingPrice > 0);
    if (sold.length < 3) return null;
    const b = low(it.brand), c = low(it.category), z = low(it.size);
    const tiers = [
      [b && c, (i) => low(i.brand) === b && low(i.category) === c, () => `${it.brand} ${it.category}`],
      [b, (i) => low(i.brand) === b, () => it.brand],
      [c && z, (i) => low(i.category) === c && low(i.size) === z, () => `${it.category} in size ${it.size}`],
      [c, (i) => low(i.category) === c, () => it.category]
    ];
    for (const [ok, match, label] of tiers) {
      if (!ok) continue;
      const m = sold.filter(match); if (m.length < 3) continue;
      const prices = m.map((i) => +i.sellingPrice).sort((x, y) => x - y);
      const mid = prices.length % 2 ? prices[(prices.length - 1) / 2] : (prices[prices.length / 2 - 1] + prices[prices.length / 2]) / 2;
      const days = m.map((i) => Calc.daysActive(i)).filter((d) => d !== null).sort((x, y) => x - y);
      const dmid = days.length ? days[Math.floor(days.length / 2)] : null;
      const all = T().state.items.filter(match);
      const thru = all.length ? m.length / all.length : null;
      const suggested = Math.max(1, Math.round(mid));
      return { price: suggested, n: m.length, label: label(), lo: prices[0], hi: prices[prices.length - 1], days: dmid, thru, profit: it.purchasePrice != null ? suggested - it.purchasePrice : null };
    }
    return null;
  }
  X.priceSuggest = priceSuggest;
  X.suggestHtml = (it, inEditor) => {
    const p = priceSuggest(it);
    if (!p) return (it.brand || it.category) && inEditor ? '<div class="sugg none"><span>💡</span><div class="small muted">Price suggestions appear once you’ve sold 3 or more similar items (same brand or category).</div></div>' : '';
    const diff = it.sellingPrice != null ? it.sellingPrice - p.price : null;
    return `<div class="sugg"><span class="sg-ico">💡</span><div class="sg-t"><b>Suggested price ${m0(p.price)}</b>
      <span class="small">From ${p.n} ${esc(p.label)} you sold: ${m0(p.lo)}–${m0(p.hi)}${p.days !== null ? `, usually sold in ${p.days} day${p.days === 1 ? '' : 's'}` : ''}${p.thru !== null && p.thru < 1 ? `, ${Math.round(p.thru * 100)}% sell-through` : ''}.${diff !== null && Math.abs(diff) >= 1 ? ` Yours is ${m0(Math.abs(diff))} ${diff > 0 ? 'higher' : 'lower'}.` : ''}</span></div>
      ${inEditor ? `<button type="button" class="btn btn-sm" data-use-price="${p.price}">Use ${m0(p.price)}</button>` : ''}</div>`;
  };
  X.on('init', () => {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-use-price]'); if (!b) return;
      const f = document.querySelector('#modalBody [name=sellingPrice]'); if (!f) return;
      f.value = b.dataset.usePrice; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true }));
      U.toast(`Price set to ${m0(+b.dataset.usePrice)}`, 'ok');
    });
  });
  X.on('sheetTop', (it) => { if (Calc.isSold(it)) return ''; const h = X.suggestHtml(it, false); return h ? `<div class="sh-card">${h.replace('class="sugg"', 'class="sugg flat"')}</div>` : ''; });

  /* =====================================================
     WHAT'S NEW (once per device after each update)
     ===================================================== */
  const CHANGES = [
    { v: '2026.12.08c', d: 'Dec 8, 2026', items: [
      ['🔄', 'Sync now really re-checks', 'Phones (iPhones especially) can quietly lose their live link to the cloud while the app sits in the background. ⟳ Sync now — and simply coming back to the app — now reconnect and fetch the latest copy.'],
      ['✏️', 'Edit always shows the latest', 'An Edit window opens with the newest copy of the item, and if the item changes on another device while it’s open (and you haven’t typed yet), it reloads by itself — or offers “Show the latest”.']
    ] },
    { v: '2026.12.08b', d: 'Dec 8, 2026', items: [
      ['📱', 'Save button always on screen', 'On Android and iPhone, windows now fit the part of the screen you can see — even with the keyboard open — so Save changes is always there. Messages show at the top while a window is open, so they never cover its buttons.']
    ] },
    { v: '2026.12.08', d: 'Dec 8, 2026', items: [
      ['💳', 'Fees and costs, side by side', 'Every sale now has a 💳 Fees box (transaction & processing, ad / promotion, and ＋ any other fee you name) that adds up to Total After Fees, and a 🧾 Costs box (shipping you paid and ＋ any other cost) that comes off your profit. You see the math right there: Selling Price − Fees = Total After Fees, and Total After Fees − item cost − costs = Profit.'],
      ['👯', 'Two people at once', 'When you and Andy use the app at the same time, changes to different parts of the same item are both kept, the screen no longer jumps or closes what you’re typing, open item details update by themselves, and Undo isn’t wiped by the other person’s changes.']
    ] },
    { v: '2026.12.01f', d: 'Dec 1, 2026', items: [
      ['🪙', 'Fees on the buyer’s sales tax', 'eBay, Depop, Facebook Marketplace, Etsy and Whatnot charge part of their fee on the sales tax the buyer pays. Estimates now include it and show how much it is, so the payout and profit you see are the real numbers.'],
      ['💵', 'Clearer money boxes', 'Recording a sale now says what goes where: Selling Price (item price, without the buyer’s tax) and Total After Fees — your actual payout.']
    ] },
    { v: '2026.12.01e', d: 'Dec 1, 2026', items: [
      ['🌴', 'Clearer tax settings', 'Settings → Taxes explains each rate: Florida has no state income tax (use just your federal rate), self-employment tax is 15.3% everywhere, and the selling sites collect sales tax for you.']
    ] },
    { v: '2026.12.01d', d: 'Dec 1, 2026', items: [
      ['🔒', 'New Security section', 'Settings → 🔒 Security now holds everything about locking: how this device opens, Change password, auto-lock and forgot-password help.'],
      ['👆', 'Open without typing your password', 'Each device picks: 🔑 Password every time, 👆 Fingerprint or face (or Windows Hello on a PC), or 🔓 Stay open. Changing your password keeps them working.']
    ] },
    { v: '2026.12.01c', d: 'Dec 1, 2026', items: [
      ['📅', 'Your period is remembered', 'The period you pick on the Overview (like Year to date) and on Reports now stays picked when you reopen the app or after an update, on each device.']
    ] },
    { v: '2026.12.01b', d: 'Dec 1, 2026', items: [
      ['🔗', 'Pick the shop for the QR code', 'Settings → Monthly goals → Packing slips & thank-you cards: the QR code can go to the shop on the site the item sold on, always one shop you choose (Poshmark, Depop, eBay, Mercari, Curtsy…), or another link.']
    ] },
    { v: '2026.12.01', d: 'Dec 1, 2026', items: [
      ['📣', 'Ad & promotion fees', 'Record a sale now has an Ad / promotion fee box and an Other sale costs box (with a note). They come off the profit everywhere — the item, Orders & Sales, reports, the printable summaries and the Excel export (as Advertising for taxes).'],
      ['⚙️', 'Ad rate per site', 'Platforms → Edit → 📣 Ads / promoted listings: set a % of the sale and/or a flat amount, and the ad fee fills in by itself when you record a sale there.']
    ] },
    { v: '2026.11.28h', d: 'Nov 28, 2026', items: [
      ['🎉', 'Holiday touches', 'In the days before a holiday, its decorations float across the top bar together with the season — pumpkins for Halloween, turkeys for Thanksgiving, shopping bags for Black Friday weekend, trees and gifts for Christmas, and more. The closest holiday wins.'],
      ['☁️', 'Clearer Getting started', 'The Guide now recommends cloud sync and explains that synced data stays encrypted and private.']
    ] },
    { v: '2026.11.28g', d: 'Nov 28, 2026', items: [
      ['🧭', '“Show me” works again', 'Show me buttons in the Guide (and the app tour) open the right Settings section and point at the setting, even when that section is closed.']
    ] },
    { v: '2026.11.28f', d: 'Nov 28, 2026', items: [
      ['🔍', 'Bigger animated logo', 'An animated logo now shows larger in the top bar, on computers and phones. Animated GIFs can be up to 400 KB.']
    ] },
    { v: '2026.11.28e', d: 'Nov 28, 2026', items: [
      ['⇅', 'Arrange your platforms', 'Platforms tab → ⇅ Arrange: drag or use the arrows, or pick My shops first, Most sales or A–Z. The order is used everywhere — Platforms, Cross-list and the menus.'],
      ['🧩', 'Platform cards fixed', 'Sign in, Cross-list ✓ and Open site now wrap inside the card instead of spilling out.']
    ] },
    { v: '2026.11.28d', d: 'Nov 28, 2026', items: [
      ['🗂️', 'Tidier Settings', 'Every Settings section is now a same-size tile with a one-line summary. Tap one to open it, tap its title again to close it, or use Open all. Your choice is remembered on this device.'],
      ['🖼️', 'Logo area fixed', 'The logo buttons and previews now stay inside the Business box.']
    ] },
    { v: '2026.11.28c', d: 'Nov 28, 2026', items: [
      ['🎞️', 'Animated logo', 'Upload a GIF (Settings → Upload logo, or click the logo in the top bar) and it plays in the top bar on every device. Your PNG logo stays on labels, slips, invoices and reports.'],
      ['⏸️', 'Stop animation', '“Stop animation” in Settings goes back to the still logo. Phones set to Reduce motion show the still logo too.']
    ] },
    { v: '2026.11.28b', d: 'Nov 28, 2026', items: [
      ['🔑', 'Sign in buttons', 'Every site has a Sign in button (Platforms tab, Dashboard and Cross-list) and a note for the email you use there. Passwords stay with your phone’s password manager.'],
      ['☑️', 'Choose Cross-list sites', 'Tick “Show this site in Cross-list” on any platform to add it — or untick to hide it.']
    ] },
    { v: '2026.11.28', d: 'Nov 28, 2026', items: [
      ['🏪', 'My shops', 'Save your shop link and username for each site (Platforms → Edit). Item details show which shops an item is on with 🔍 Find in my shop, the Dashboard gets Open-my-shop buttons, and packing slips, thank-you cards and invoices say “Shop with me”. Cross-list now offers just your shops.'],
      ['💲', 'Per-site listing defaults', 'Give each site a price rule (+$ or +%, rounded), its own title and description style, and a sign-off — Cross-list fills them in.'],
      ['📋', 'Paste any listing link', 'Paste a link into Where it’s listed and it lands under the right site; in Cross-list a link from another site is saved where it belongs.'],
      ['🔗', 'Not on all my shops', 'A new Inventory filter for items missing from one of your shops.'],
      ['🌸', 'Curtsy built in', 'Curtsy is now a built-in platform with its fees and Cross-list support.']
    ] },
    { v: '2026.11.27n', d: 'Nov 27, 2026', items: [
      ['🧹', 'Fix spellings', 'Settings → Fix spellings lists every brand, color, size and material, points out look-alikes (Shein / SHEIN / Shien) and fixes a misspelling on every item at once — names too, if you like. One Undo takes it back.'],
      ['🎤', 'Mic out of the way', 'On a PC, the microphone in boxes with suggestions (like Brand) now sits left of the dropdown arrow, so opening the list never turns the mic on.']
    ] },
    { v: '2026.11.27m', d: 'Nov 27, 2026', items: [
      ['🔎', 'Curtsy in Research prices', 'Curtsy now has its own button in Research prices, with ★ Ours when the item is listed there.']
    ] },
    { v: '2026.11.27l', d: 'Nov 27, 2026', items: [
      ['🔗', 'Listing-update files', 'Restore can now take a file that only adds listing links and site prices to existing items — nothing else changes, it syncs, and Undo takes it back.']
    ] },
    { v: '2026.11.27k', d: 'Nov 27, 2026', items: [
      ['➕', 'Quick add', 'A floating ＋ Add item button on phones and tablets: start with photos, type it in, or copy an item. A short form with Save & add another for whole hauls, and More details for the full editor.']
    ] },
    { v: '2026.11.27j', d: 'Nov 27, 2026', items: [
      ['🎯', 'Tidier select-all', 'In card and gallery views the select-all checkbox now sits centered in its bubble, labelled “All”.']
    ] },
    { v: '2026.11.27i', d: 'Nov 27, 2026', items: [
      ['🔐', 'No auto-lock mid-job', 'Auto-lock now waits while a backup, restore, photo download or Excel report is running, and the countdown restarts when it finishes. Pressing Lock during one asks first.']
    ] },
    { v: '2026.11.27h', d: 'Nov 27, 2026', items: [
      ['💾', 'Backups of any size', 'Backups are now written one record per line, so they work no matter how many photos you have (the old way failed past about 500 MB). Restoring reads them a piece at a time with a progress card. Older backups still restore as before.']
    ] },
    { v: '2026.11.27g', d: 'Nov 27, 2026', items: [
      ['⏳', 'Backup spinner', 'While a backup is being built the Backup button spins and locks, and a card at the bottom shows what it’s doing — no more wondering whether to click again. Backups are also a little smaller and faster to make.']
    ] },
    { v: '2026.11.27f', d: 'Nov 27, 2026', items: [
      ['🧹', 'Restore files can fix mistakes', 'A restore file can now remove photos or items that were added by mistake before bringing in the right ones.']
    ] },
    { v: '2026.11.27d', d: 'Nov 27, 2026', items: [
      ['📥', 'Photos from links', 'Restore files can now bring in photos by link — the app downloads and saves them for you, with a progress bar. Used to pull in the pictures from your Poshmark and Depop listings.']
    ] },
    { v: '2026.11.27c', d: 'Nov 27, 2026', items: [
      ['🔎', 'Research prices: sold AND listed', 'Each site now has Sold and Listed buttons (eBay, Poshmark, Mercari), plus Vinted, ThredUp, Facebook Marketplace and Etsy. ★ Ours opens your own listing, and ⚙ Sites picks which sites show.']
    ] },
    { v: '2026.11.27b', d: 'Nov 27, 2026', items: [
      ['🧬', 'Duplicate photo protection', 'Adding a photo an item already has is skipped — even if it was renamed, resized or came from the other phone. The app compares the pictures themselves, so different shots of the same item are still added.']
    ] },
    { v: '2026.11.27', d: 'Nov 27, 2026', items: [
      ['⏳', 'Clearer photo saving in the editor', 'After you add photos in the item editor, a note says what will happen and the Save button pulses until you save. Cancel warns you once before throwing new photos away.']
    ] },
    { v: '2026.11.26j', d: 'Nov 26, 2026', items: [
      ['🧵', 'Material field', 'Items now have a Material field (right after Condition) for fabric content like “95% cotton, 5% spandex”. It shows in item details, the cross-list helper, listing descriptions ({material}), spreadsheet import/export and the Excel report. Turn on the column in Inventory → Columns.']
    ] },
    { v: '2026.11.26i', d: 'Nov 26, 2026', items: [
      ['🗑️', 'Delete several photos at once', 'In an item’s photo manager, tick photos (or Select all) and tap Delete selected.'],
      ['🧹', 'Remove photos from many items', 'Select items in Inventory → Remove photos… to delete all their photos, or only the extras and keep the covers.']
    ] },
    { v: '2026.11.26h', d: 'Nov 26, 2026', items: [
      ['💵', 'A price for each site', 'Give each listing its own price. The price column shows the range (like $29–$32), site chips show each price, and recording a sale fills in the price of the site it sold on.']
    ] },
    { v: '2026.11.26g', d: 'Nov 26, 2026', items: [
      ['#️⃣', 'Search by SKU', 'Typing a SKU number now shows exactly that SKU (in stock and sold). Add * to see every SKU that starts with it — like 1* for 1, 10–19, 100–199…'],
      ['🏷️', 'SKU on gallery cards', 'Gallery cards show the SKU in a dark pill on the top right of the photo.']
    ] },
    { v: '2026.11.26f', d: 'Nov 26, 2026', items: [
      ['👆', 'Swipe through photos', 'In item details, swipe the photo (or use ‹ › , the dots or the arrow keys) to see all of an item’s photos.'],
      ['🖼️', 'Photos on cards', 'New setting (Settings → Business): keep cards on the cover photo, run a slideshow, or cycle on hover — with your choice of speed and fade, slide or no transition.']
    ] },
    { v: '2026.11.26e', d: 'Nov 26, 2026', items: [
      ['🖼️', 'Drag & drop photos everywhere', 'Drop one or more images onto an item row, card, gallery tile, the item details window, the photo viewer, the item editor or your logo box.'],
      ['❓', 'Add, replace or keep', 'If the item already has a photo, you choose: add the new ones to its photo carousel, replace the cover, or keep what’s there.'],
      ['🛠️', 'Item details buttons fixed', '“Add a photo”, “Packing slip” and “Thank-you card” in the item details window work again.']
    ] },
    { v: '2026.11.26d', d: 'Nov 26, 2026', items: [
      ['🖱️', 'Sort buttons on computers', 'In Cards and Gallery view, the row of sort buttons now wraps onto a second line on computers, so every button is reachable.']
    ] },
    { v: '2026.11.26c', d: 'Nov 26, 2026', items: [
      ['🔒', 'Settings stay put', 'Sync now merges the two phones’ settings one by one, so a setting one phone doesn’t have (like the Gmail invoice link and key) is never wiped. Each device also keeps a protected copy of the Gmail details and puts them back if they go missing.']
    ] },
    { v: '2026.11.26', d: 'Nov 26, 2026', items: [
      ['🔢', 'Group by SKU', 'A new Inventory button shows every item with the same SKU together — the ones you still have first, then the sold ones.'],
      ['🧮', 'Inventory Estimate fixed', 'The Inventory Estimate total now counts only items still in stock, and totals stay the same when sold items are hidden.'],
      ['🛠️', 'Delist fix', 'Sold items no longer ask to be delisted from the site they sold on. Restoring a backup had marked those as still listed; that’s repaired automatically.']
    ] },
    { v: '2026.11.25f', d: 'Nov 25, 2026', items: [
      ['🔐', 'Clearer Gmail permission help', 'If Google hasn’t given the Gmail script permission to send email, the app now explains exactly how to fix it.']
    ] },
    { v: '2026.11.25e', d: 'Nov 25, 2026', items: [
      ['📋', 'Active items first', 'Inventory now lists the items you still have first, in SKU order, with sold items below a gold line.'],
      ['🙈', 'Hide sold', 'One tap hides sold and donated items for a clean view of your active inventory.']
    ] },
    { v: '2026.11.25d', d: 'Nov 25, 2026', items: [
      ['🔑', 'Reset your password by email', 'Forgot the password? On the lock screen, tap “Email me a reset code” — it goes to the shop’s Gmail. Reset questions and the hint still work too.']
    ] },
    { v: '2026.11.25c', d: 'Nov 25, 2026', items: [
      ['🧾', 'Invoices for buyers', 'Sold item → 🧾 Invoice makes a branded PDF invoice (one item or a whole bundle order) with the buyer’s name, shipping, tax and a PAID stamp.'],
      ['✉️', 'One-tap email from your Gmail', 'After a one-time setup (Settings → Email invoices), invoices go straight to the buyer from your own Gmail, with the PDF attached. Free — up to 100 emails a day.'],
      ['📤', 'Send / share PDF', 'Works with no setup: opens your phone’s share sheet with the invoice attached — pick Gmail, Messages or WhatsApp. On a computer it downloads the PDF and opens an email.'],
      ['🔔', 'Invoice reminder', 'After you record a sale, a small “Send the buyer an invoice?” button pops up (turn it off in Settings).']
    ] },
    { v: '2026.11.25b', d: 'Nov 25, 2026', items: [
      ['📣', 'Share cards', 'Item details → 📣 Share card makes a polished image for Instagram, Facebook or Stories — “For sale” or “Just sold!”, with your photo, logo, price and shop link.'],
      ['💡', 'Smart price suggestions', 'When you add or edit an item, the app suggests a price from what similar items (same brand or category) sold for — with how fast they sold.'],
      ['🎯', 'Goal celebrations', 'Confetti when you hit a monthly goal, plus “🔥 months in a row” streaks on the Dashboard.'],
      ['✨', 'Seasonal touches', 'Snow in winter, petals in spring, leaves in fall — gently, in the header. Turn off in Settings → Business.'],
      ['⏳', 'Smoother start', 'Shimmering placeholders while your data unlocks, instead of a blank screen.'],
      ['🆕', 'What’s new', 'This note — after each update, once per device.']] },
    { v: '2026.11.25', d: 'Nov 25, 2026', items: [['📖', 'Guide', 'Help for Samsung phones (set Google as voice input) and turning on Siri & Dictation on iPhone.']] },
    { v: '2026.11.24m', d: 'Nov 24, 2026', items: [['🔊', 'Read aloud', 'Press and hold any box — or a whole item card, row or tile — and let go to hear it.']] },
    { v: '2026.11.24k', d: 'Nov 24, 2026', items: [['🎤', 'Voice typing', 'Tap the microphone in text boxes and searches and speak instead of typing.']] },
    { v: '2026.11.24j', d: 'Nov 24, 2026', items: [['🗓️', 'Year in Review tabs', 'Pick any year from a row of tabs.']] },
    { v: '2026.11.24h', d: 'Nov 24, 2026', items: [['🎁', 'Bundles, offers & returns', 'One order for several items, logged offers, refunds and returns.'], ['🛍️', 'Hauls & bins', 'Sourcing trips with cost splitting; storage bins with printable labels.'], ['📸', 'More photos', 'Several photos per item with a cover and a photo editor.'], ['🔎', 'Search everything', 'Ctrl+K / ⌘K finds items, sales, settings and help.'], ['🏆', 'Milestones & Year in Review', 'Badges, celebrations and an animated yearly recap.']] }
  ];
  X.changes = CHANGES;
  function whatsNew(since) {
    const list = since && since !== 'new' ? CHANGES.filter((c) => c.v > since) : CHANGES.slice(0, 1);
    if (!list.length) return;
    const body = `<div class="wn">${list.map((c, i) => `<section class="wn-rel"><div class="wn-h"><b>${i === 0 && c.v === T().APP_VERSION ? 'This update' : 'Earlier'}</b><span class="muted small">${esc(c.d)} · version ${esc(c.v)}</span></div>
      <div class="wn-items">${c.items.map(([ic, t, d]) => `<div class="wn-it"><span class="wn-ic">${ic}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></div>`).join('')}</div></section>`).join('')}</div>`;
    U.modal({ title: '🆕 What’s new in Thriftaholics', wide: true, body, buttons: [{ label: 'Open the Guide', value: 'guide', cls: 'btn-ghost' }, { label: 'Got it', value: null, cls: 'btn-primary' }] })
      .then((r) => { if (r === 'guide') T().showView('guide'); });
  }
  X.whatsNew = whatsNew;

  /* ---------- wiring ---------- */
  X.on('init', () => {
    const wait = setInterval(() => {
      if (!Store.unlocked || !T().state.settings) return;
      clearInterval(wait);
      startSeason();
      checkGoals(!S().goalHitsSeen); if (!S().goalHitsSeen) { S().goalHitsSeen = true; T().saveSettings(); }
      // after an update (not on a brand-new install), once the welcome dialogs are out of the way
      const prev = T().state.prevVersion;
      if (prev && prev !== 'new' && !navigator.webdriver) {
        let n = 0; const iv = setInterval(() => { if (++n > 60) clearInterval(iv); if (document.getElementById('modal').classList.contains('hidden') && !document.querySelector('.tour')) { clearInterval(iv); setTimeout(() => whatsNew(prev), 700); } }, 1000);
      }
    }, 700);
  });
  X.on('view', (v) => { if (v === 'settings') setTimeout(() => { renderSeasonSetting(); renderWnButton(); }, 20); });
  function renderWnButton() {
    const card = document.getElementById('setShowName'); if (!card || document.getElementById('btnWhatsNew')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'btnWhatsNew'; b.className = 'btn btn-sm'; b.textContent = `🆕 What’s new (version ${T().APP_VERSION})`;
    b.addEventListener('click', () => whatsNew(CHANGES[3] ? CHANGES[3].v : null));
    const head = document.querySelector('#view-settings .view-head');
    b.className = 'btn btn-ghost';
    if (head) { let box = head.querySelector('.set-head-btns'); if (!box) { box = document.createElement('div'); box.className = 'set-head-btns'; head.appendChild(box); } box.prepend(b); } else card.closest('.card').appendChild(b);
  }
})();
