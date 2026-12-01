/* Settings layout: every Settings card is a same-size tile with a one-line summary.
   Tap a tile to open it; an open card spans the full width and lays its contents out in up to two columns.
   Which cards are open is remembered on this device. */
(function () {
  'use strict';
  const KEY = 'ta.setOpen';
  const SUMS = {
    'business': 'Name, logo, look of the app, voice & sounds',
    'inventory color coding': 'Aging & stale days · categories, statuses, expense lists',
    'fix spellings': 'Fix typos in brands, colors, sizes & materials',
    'taxes': 'Tax rates for your estimates',
    'security': 'How this device opens, password, auto-lock & reset help',
    'daily routine': 'Your daily checklist in the Action Center',
    'shipping packages': 'Your usual boxes, weights & shipping costs',
    'email invoices': 'One-tap invoice emails from Andy’s Gmail',
    'selling plan (price drops)': 'Automatic price-drop steps & reminders',
    'listing templates': 'Title & description templates, condition choices',
    'monthly goals': 'Sales goals, mileage, reminders · labels, slips & cards',
    'data & backups': 'Backup, restore, cloud sync & erase',
  };
  const ICONS = { 'business': '🏷️', 'inventory color coding': '🎨', 'taxes': '🧾', 'daily routine': '✅', 'shipping packages': '📦',
    'selling plan (price drops)': '📉', 'listing templates': '📝', 'monthly goals': '🎯', 'data & backups': '💾' };
  const load = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (_) { return new Set(); } };
  const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch (_) {} };
  let open = load();
  const grid = () => document.querySelector('#view-settings .settings-grid');
  const keyOf = (h) => (h.dataset.setKey || h.textContent).replace(/[^\p{L}\p{N}&() ]/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();

  function decorate(card) {
    const h = card.firstElementChild;
    if (!h || h.tagName !== 'H3') return;
    if (!h.classList.contains('set-h')) {
      const k = keyOf(h);
      h.dataset.setKey = k;
      const hasIcon = /^\P{L}/u.test(h.textContent.trim());
      const title = h.innerHTML;
      const sum = SUMS[k] || '';
      h.innerHTML = `<span class="set-t">${hasIcon || !ICONS[k] ? '' : ICONS[k] + ' '}${title}</span>${sum ? `<span class="set-sum">${sum}</span>` : ''}<span class="set-chev" aria-hidden="true"></span>`;
      h.classList.add('set-h'); h.tabIndex = 0; h.setAttribute('role', 'button');
    }
    const k = h.dataset.setKey, isOpen = open.has(k);
    card.classList.add('set-card');
    card.classList.toggle('set-o', isOpen); card.classList.toggle('set-c', !isOpen);
    h.setAttribute('aria-expanded', String(isOpen));
  }
  const decorateAll = () => { const g = grid(); if (g) [...g.children].forEach((c) => c.classList.contains('card') && decorate(c)); syncAllBtn(); };

  function setOpen(card, on, scroll) {
    const h = card.firstElementChild; if (!h || !h.dataset.setKey) return;
    if (on) open.add(h.dataset.setKey); else open.delete(h.dataset.setKey);
    save(open); decorate(card); syncAllBtn();
    if (on && scroll) setTimeout(() => card.scrollIntoView({ block: 'start', behavior: 'smooth' }), 30);
  }
  function syncAllBtn() {
    const b = document.getElementById('setAllBtn'), g = grid(); if (!b || !g) return;
    const cards = [...g.querySelectorAll(':scope > .set-card')];
    b.textContent = cards.length && cards.every((c) => c.classList.contains('set-o')) ? 'Close all' : 'Open all';
  }

  function init() {
    const g = grid(); if (!g) return;
    const head = document.querySelector('#view-settings .view-head');
    if (head && !document.getElementById('setAllBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'setAllBtn'; b.className = 'btn btn-ghost'; b.textContent = 'Open all';
      b.onclick = () => { const cards = [...g.querySelectorAll(':scope > .set-card')]; const all = b.textContent === 'Open all'; cards.forEach((c) => (all ? open.add(c.firstElementChild.dataset.setKey) : open.delete(c.firstElementChild.dataset.setKey))); save(open); decorateAll(); };
      let box = head.querySelector('.set-head-btns'); if (!box) { box = document.createElement('div'); box.className = 'set-head-btns'; head.appendChild(box); } box.appendChild(b);
    }
    decorateAll();
    g.addEventListener('click', (e) => {
      const h = e.target.closest('.set-h'); if (!h || h.parentElement.parentElement !== g) return;
      if (e.target.closest('a,button,input,select,textarea,label')) return;
      const card = h.parentElement; setOpen(card, !card.classList.contains('set-o'), true);
    });
    g.addEventListener('keydown', (e) => {
      const h = e.target.closest && e.target.closest('.set-h'); if (!h || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); const card = h.parentElement; setOpen(card, !card.classList.contains('set-o'), true);
    });
    // cards that other parts of the app re-draw get their tile header back
    new MutationObserver(() => { [...g.children].forEach((c) => { if (c.classList.contains('card') && c.firstElementChild && !c.firstElementChild.classList.contains('set-h')) decorate(c); }); }).observe(g, { childList: true, subtree: true });
    // anything that jumps to a setting (search, links, "set up sync"…) opens its card first
    const reveal = (el) => { const c = el && el.closest && el.closest('#view-settings .settings-grid > .set-c'); if (c) { setOpen(c, true, false); return true; } return false; };
    window.SetUI = { reveal };
    const sIV = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (...a) { reveal(this); return sIV.apply(this, a); };
    const foc = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (...a) { reveal(this); return foc.apply(this, a); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
