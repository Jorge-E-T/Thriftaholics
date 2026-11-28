/* =========================================================
   My shops — the seller's own shop on each platform
   (set on the Platforms tab: shop link + username).
   • Item details: which of her shops the item is on, with
     “Find in my shop” for the ones without a saved link.
   • Dashboard: one-tap “Open my shop” buttons.
   • Inventory filter “Not on all my shops”.
   • “Shop with me” line for packing slips, thank-you cards
     and invoices — the site the buyer used comes first.
   ========================================================= */
(function () {
  'use strict';
  const X = window.Ext; if (!X) return;
  const T = () => window.TA;
  const esc = (s) => U.esc(s);
  const low = (s) => String(s || '').toLowerCase();

  const active = () => T().profiles().filter((p) => p.active !== false && !/^in person$/i.test(p.name));
  const myShops = () => active().filter((p) => (p.shopUrl || '').trim() || (p.handle || '').trim());
  // which sites count as “all my shops”: the ones with a shop set, otherwise every active platform
  const shopSites = () => { const m = myShops(); return m.length ? m : T().xlTargets(); };
  const handleOf = (p) => {
    const h = String(p.handle || '').trim().replace(/^@/, '');
    if (h) return h;
    const u = String(p.shopUrl || '');
    const m = u.match(/poshmark\.com\/closet\/([^/?#]+)/i) || u.match(/[?&]_ssn=([^&#]+)/i) || u.match(/ebay\.com\/(?:usr|str)\/([^/?#]+)/i)
      || u.match(/mercari\.com\/u\/([^/?#]+)/i) || u.match(/depop\.com\/([^/?#]+)\/?$/i);
    return m ? decodeURIComponent(m[1]) : '';
  };
  const shopUrlOf = (p) => {
    if ((p.shopUrl || '').trim()) return U.normUrl(p.shopUrl);
    const h = handleOf(p); if (!h) return '';
    const k = low(p.name);
    if (k.includes('poshmark')) return `https://poshmark.com/closet/${encodeURIComponent(h)}`;
    if (k.includes('ebay')) return `https://www.ebay.com/sch/i.html?_ssn=${encodeURIComponent(h)}`;
    if (k.includes('mercari')) return `https://www.mercari.com/u/${encodeURIComponent(h)}/`;
    if (k.includes('depop')) return `https://www.depop.com/${encodeURIComponent(h)}/`;
    return '';
  };
  const shown = (p) => { const h = String(p.handle || '').trim(); return h ? (h.startsWith('@') || /\s/.test(h) ? h : '@' + h) : ''; };
  // a few words that identify the item — whole titles are too strict for a shop search
  const words = (it) => {
    const stop = new Set(['nwt', 'nwot', 'size', 'new', 'with', 'tags', 'vintage', 'vtg', 'y2k', 'the', 'and', 'in', 'of', 'i', '|', '-', '&']);
    const ws = String(it.name || '').replace(/[|()[\]]/g, ' ').split(/\s+/).filter((w) => w && !stop.has(w.toLowerCase()) && !/^(xs|s|m|l|xl|xxl|small|medium|large)$/i.test(w));
    return ws.slice(0, 4).join(' ');
  };
  /** a link that finds this item in her own shop (or just opens the shop where a site can't search one shop) */
  function findUrl(p, it) {
    const h = handleOf(p), q = encodeURIComponent(words(it)), k = low(p.name);
    if (h && k.includes('poshmark')) return { url: `https://poshmark.com/closet/${encodeURIComponent(h)}?availability=all&query=${q}`, search: true };
    if (h && k.includes('ebay')) return { url: `https://www.ebay.com/sch/i.html?_ssn=${encodeURIComponent(h)}&_nkw=${q}`, search: true };
    const u = shopUrlOf(p); return u ? { url: u, search: false } : null;
  }
  const listingOn = (it, p) => (it.listings || []).find((l) => low(l.platform) === low(p.name));
  /** sites from her shops where this (unsold) item has no live listing */
  function missingSites(it) {
    if (!it || Calc.isSold(it)) return [];
    return shopSites().filter((p) => { const l = listingOn(it, p); return !l || l.status !== 'active'; });
  }
  /** shops for “Shop with me”, the given platform first */
  function shopList(first) {
    const f = low(first);
    return myShops().map((p) => ({ name: p.name, handle: shown(p), url: shopUrlOf(p) }))
      .sort((a, b) => (low(b.name) === f) - (low(a.name) === f));
  }
  const shopsText = (first) => shopList(first).map((s) => `${s.name}${s.handle ? ' ' + s.handle : ''}`).join(' · ');
  X.missingSites = missingSites; X.shopList = shopList; X.shopsText = shopsText; X.myShops = myShops; X.findInShop = findUrl;

  /* ---------- item details: my shops panel ---------- */
  X.on('sheetTop', (it) => {
    const sites = shopSites(); if (!sites.length) return '';
    const sold = Calc.isSold(it);
    const rows = sites.map((p) => {
      const l = listingOn(it, p); const live = l && l.status === 'active';
      if (sold && !live) return '';
      const f = findUrl(p, it);
      const link = live && l.url ? `<a class="ms-go" href="${esc(U.normUrl(l.url))}" target="_blank" rel="noopener noreferrer">Open listing ↗</a>`
        : f ? `<a class="ms-go" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" title="${f.search ? 'Search my shop for this item' : 'Open my shop'}">${f.search ? '🔍 Find in my shop' : '🏪 Open my shop'}</a>` : '';
      const state = sold ? (live ? '<span class="ms-st warn">Still listed — delist</span>' : '') : live ? `<span class="ms-st ok">✓ Listed${l.url ? '' : ' (no link)'}</span>` : '<span class="ms-st no">Not listed</span>';
      return `<div class="ms-row" style="--c:${esc(p.color)}"><b>${esc(p.name)}</b>${state}${link}</div>`;
    }).join('');
    if (!rows) return '';
    const miss = sold ? 0 : missingSites(it).length;
    return `<div class="sh-card sh-wide my-shops"><div class="ms-head"><h4>🏪 My shops</h4>${miss ? `<span class="muted small">Not on ${miss} of ${sites.length}</span><button type="button" class="btn btn-sm btn-xl" data-sh="xlist">Cross-list</button>` : sold ? '' : '<span class="ms-all">On all your shops ✓</span>'}</div>
      <div class="ms-rows">${rows}</div>
      <p class="muted small ms-tip">No link saved? “Find in my shop” searches your Poshmark and eBay shop for it; for other sites it opens your shop. Paste the listing link in <b>Edit all fields</b> to save it.</p></div>`;
  });

  /* ---------- dashboard: open my shops ---------- */
  function renderDash() {
    const host = document.getElementById('milestonesCard'); if (!host) return;
    let box = document.getElementById('myShopsCard');
    const shops = myShops();
    if (!shops.length) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('div'); box.id = 'myShopsCard'; host.insertAdjacentElement('beforebegin', box); }
    const forSale = T().state.items.filter((i) => !Calc.isSold(i));
    const missing = forSale.filter((i) => missingSites(i).length).length;
    box.innerHTML = `<div class="card my-shops-dash"><div class="card-head"><h3>🏪 My shops</h3>${missing ? `<button type="button" class="btn btn-sm" data-shops-missing>🔗 ${missing} item${missing === 1 ? '' : 's'} not on every shop</button>` : '<span class="muted small">Every item is on all your shops ✓</span>'}</div>
      <div class="msd-row">${shops.map((p) => { const u = shopUrlOf(p); const n = forSale.filter((i) => { const l = listingOn(i, p); return l && l.status === 'active'; }).length;
        const login = T().loginOf ? T().loginOf(p) : '';
        return `<div class="msd" style="--c:${esc(p.color)}"><b>${esc(p.name)}</b><span>${esc(shown(p) || '')}</span><em>${n} listed</em>
          <div class="msd-links">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">🏪 Open shop</a>` : ''}${login ? `<a href="${esc(login)}" target="_blank" rel="noopener noreferrer" title="${p.loginEmail ? 'Sign in as ' + esc(p.loginEmail) : 'Sign in'}">🔑 Sign in</a>` : ''}</div></div>`; }).join('')}</div></div>`;
  }
  X.on('dashboard', renderDash);
  X.on('commit', () => { if (document.getElementById('myShopsCard')) renderDash(); });

  /* ---------- inventory filter: not on all my shops ---------- */
  function addFilter() {
    const sel = document.getElementById('fAge'); if (!sel || sel.querySelector('option[value="nolink"]')) return;
    const o = document.createElement('option'); o.value = 'nolink'; o.textContent = '🔗 Not on all my shops'; sel.appendChild(o);
  }
  function showMissing() {
    const t = T(); t.showView('inventory');
    setTimeout(() => { addFilter(); const sel = document.getElementById('fAge'); sel.value = 'nolink'; sel.dispatchEvent(new Event('change', { bubbles: true })); }, 60);
  }
  X.showNotOnAllShops = showMissing;
  X.on('init', () => {
    addFilter();
    document.addEventListener('click', (e) => { if (e.target.closest('[data-shops-missing]')) showMissing(); });
  });
})();
