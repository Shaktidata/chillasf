/* shop.js: product grid with search, filters, collections and sort, plus the quick-view modal. */
(function () {
  'use strict';
  const OF = (window.OF = window.OF || {});
  const DEFAULTS = { category: '', colour: '', size: '', max: 250, sort: 'featured', gender: '', q: '', collection: '' };
  const f = Object.assign({}, DEFAULTS);

  // Men = men + unisex, Women = women + unisex, Unisex = unisex only.
  const genderMatch = (p) => !f.gender || p.gender === f.gender || (f.gender !== 'unisex' && p.gender === 'unisex');
  // Every search word must appear in the product name or description. Accents are ignored ("pique" finds "Piqué").
  const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchMatch = (p, terms) => !terms.length || terms.every((t) => fold(`${p.name} ${p.description || ''}`).includes(t));
  const isFiltered = () => Object.keys(DEFAULTS).some((k) => f[k] !== DEFAULTS[k]);
  const qv = { id: null, colour: null, size: null };

  function list() {
    const terms = fold(f.q.trim()).split(/\s+/).filter(Boolean);
    let ps = OF.PRODUCTS.filter((p) => OF.hasArt(p) && (!f.category || p.category === f.category)
      && (!f.colour || p.colours.includes(f.colour))
      && (!f.size || p.sizes.includes(f.size))
      && p.price <= f.max
      && genderMatch(p)
      && (!f.collection || OF.inCollection(p, f.collection))
      && searchMatch(p, terms));
    if (f.sort === 'price-asc') ps = ps.slice().sort((a, b) => a.price - b.price || a.featured - b.featured);
    else if (f.sort === 'price-desc') ps = ps.slice().sort((a, b) => b.price - a.price || a.featured - b.featured);
    else if (f.sort === 'featured') ps = ps.slice().sort((a, b) => (!!OF.photoFor(b) - !!OF.photoFor(a)) || a.featured - b.featured); // photographed pieces first
    else if (f.sort === 'new') ps = ps.slice().sort((a, b) => (b.tags.includes('new') - a.tags.includes('new')) || a.featured - b.featured);
    return ps;
  }

  function render() {
    const ps = list();
    OF.$('#shopCount').textContent = `${ps.length} piece${ps.length === 1 ? '' : 's'}`;
    OF.$('#shopReset').hidden = !isFiltered();
    const hiddenActive = ['category', 'colour', 'size', 'max', 'sort'].filter((k) => f[k] !== DEFAULTS[k]).length;
    OF.$('#shopMoreLabel').textContent = hiddenActive ? `More filters (${hiddenActive})` : 'More filters';
    OF.$('#shopGrid').innerHTML = ps.length ? ps.map((p) => {
      const col = f.colour && p.colours.includes(f.colour) ? f.colour : p.defaultColour;
      const tag = p.tags.includes('new') ? '<span class="badge">New</span>' : p.tags.includes('bestseller') ? '<span class="badge badge-soft">Bestseller</span>' : '';
      return `<article class="p-card">
        <button type="button" class="p-thumb" data-qv="${p.id}" data-colour="${col}" aria-label="Quick view: ${OF.esc(OF.itemName(p.id, col))}">${OF.productImage(p, col, { caption: true, alt: '' })}${tag}</button>
        <div class="p-info">
          <h3>${OF.esc(p.name)}</h3>
          <p class="price">${OF.money(p.price)}</p>
          <p class="dots" aria-label="${p.colours.length} colours: ${p.colours.map(OF.colourLabel).join(', ')}">${p.colours.map((c) => `<span class="dot" style="--sw:${OF.COLOURS[c].hex}"></span>`).join('')}</p>
        </div>
        <div class="p-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-qv="${p.id}" data-colour="${col}">Quick view</button>
          ${OF.inBuilder(p) ? `<button type="button" class="btn btn-ghost btn-sm" data-try="${p.id}" data-colour="${col}">Try in builder</button>` : ''}
        </div>
      </article>`;
    }).join('') : '<div class="shop-empty"><p class="muted">Nothing matches. Try widening the filters.</p><button type="button" class="btn btn-ghost btn-sm" data-shop-reset>Reset filters</button></div>';
  }

  function renderCollections() {
    const chip = (id, label) => `<button type="button" class="chip" data-collection="${id}" aria-pressed="${f.collection === id}">${OF.esc(label)}</button>`;
    const shown = OF.PRODUCTS.filter(OF.hasArt);
    OF.$('#shopCollections').innerHTML = chip('', 'All')
      + OF.COLLECTIONS.filter((c) => shown.some((p) => OF.inCollection(p, c.id))).map((c) => chip(c.id, c.label)).join('');
  }

  function reset() {
    Object.assign(f, DEFAULTS);
    OF.$('#shopSearch').value = '';
    ['#shopGender', '#shopCategory', '#shopColour', '#shopSize'].forEach((s) => { OF.$(s).value = ''; });
    OF.$('#shopSort').value = DEFAULTS.sort;
    OF.$('#shopPrice').value = DEFAULTS.max; OF.$('#shopPriceOut').textContent = OF.money(DEFAULTS.max);
    renderCollections(); render();
  }

  function guideFor(p) {
    const g = OF.SIZE_GUIDE[OF.sizeKind(p)];
    return `<table class="size-table"><thead><tr>${g.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${g.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
  }

  function renderQV(focusSel) {
    const p = OF.byId[qv.id];
    OF.$('#qvTitle').textContent = p.name;
    OF.$('#qvBody').innerHTML = `
      <div class="qv">
        <div class="qv-img">${OF.productImage(p, qv.colour, { caption: true, eager: true })}</div>
        <div class="qv-info">
          <p class="price big">${OF.money(p.price)}</p>
          <p>${OF.esc(p.fabric)}. ${OF.esc(p.fit)} fit.</p>
          <dl class="spec">
            <div><dt>Fit note</dt><dd>${OF.esc(p.fitNote)}</dd></div>
            <div><dt>Care</dt><dd>${OF.esc(p.care)}</dd></div>
            <div><dt>Good for</dt><dd>${p.occasions.map((o) => OF.OCCASIONS[o].label).join(', ')}</dd></div>
          </dl>
          <p class="field-label">Colour: <strong>${OF.colourLabel(qv.colour)}</strong></p>
          <div class="swatches" role="group" aria-label="Colour">${OF.swatches(p, qv.colour, 'data-qv-colour')}</div>
          <p class="field-label" id="qvSizeLabel">Size</p>
          <div class="size-row" role="radiogroup" aria-labelledby="qvSizeLabel">${p.sizes.map((s) =>
            `<button type="button" role="radio" class="size-btn" data-qv-size="${s}" aria-checked="${s === qv.size}" tabindex="${s === qv.size || (!qv.size && s === p.sizes[0]) ? 0 : -1}">${s}</button>`).join('')}</div>
          <p class="field-err" id="qvErr" role="alert"></p>
          <div class="btn-row">
            <button type="button" class="btn btn-primary" data-qv-add>Add to cart</button>
            ${OF.inBuilder(p) ? '<button type="button" class="btn btn-ghost" data-qv-try>Try in builder</button>' : ''}
          </div>
          <details class="size-guide"><summary>Size guide</summary>${guideFor(p)}</details>
        </div>
      </div>`;
    if (focusSel) { const el = OF.$(focusSel, OF.$('#qvBody')); if (el) el.focus(); }
  }

  function openQV(id, colour, trigger) {
    const p = OF.byId[id];
    qv.id = id; qv.colour = colour || p.defaultColour; qv.size = OF.defaultSize(p);
    renderQV();
    OF.modal.open(OF.$('#quickView'), trigger);
  }

  OF.shop = {
    openQV,
    reset,
    results: () => list().map((p) => p.id),
    init() {
      const cat = OF.$('#shopCategory'), col = OF.$('#shopColour'), size = OF.$('#shopSize'), price = OF.$('#shopPrice'), sort = OF.$('#shopSort');
      // Offer only categories and colours that the visible catalogue actually has.
      const shown = OF.PRODUCTS.filter(OF.hasArt);
      cat.innerHTML += OF.SHOP_CATEGORIES.filter((c) => shown.some((p) => p.category === c.id))
        .map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
      col.innerHTML += Object.keys(OF.COLOURS).filter((c) => shown.some((p) => p.colours.includes(c)))
        .map((c) => `<option value="${c}">${OF.COLOURS[c].label}</option>`).join('');
      size.innerHTML += ['XS', 'S', 'M', 'L', 'XL', 'XXL', '6', '7', '8', '9', '10', '11', '12', '13', 'One size'].map((s) => `<option>${s}</option>`).join('');
      const gen = OF.$('#shopGender'), search = OF.$('#shopSearch');
      // "More filters" collapses only at 860px and below (matches the CSS breakpoint). Desktop always shows the filters.
      const narrow = window.matchMedia('(max-width: 860px)');
      const syncMore = () => { OF.$('#shopMore').open = !narrow.matches; };
      syncMore();
      if (narrow.addEventListener) narrow.addEventListener('change', syncMore);
      gen.innerHTML += OF.GENDERS.map((g) => `<option value="${g.id}">${g.label}</option>`).join('');
      gen.addEventListener('change', () => { f.gender = gen.value; render(); });
      search.addEventListener('input', () => { f.q = search.value; render(); });
      OF.$('#shopCollections').addEventListener('click', (e) => {
        const c = e.target.closest('[data-collection]');
        if (!c) return;
        f.collection = f.collection === c.dataset.collection ? '' : c.dataset.collection;
        renderCollections(); render();
      });
      OF.$('#shopReset').addEventListener('click', () => { reset(); search.focus(); });
      cat.addEventListener('change', () => { f.category = cat.value; render(); });
      col.addEventListener('change', () => { f.colour = col.value; render(); });
      size.addEventListener('change', () => { f.size = size.value; render(); });
      sort.addEventListener('change', () => { f.sort = sort.value; render(); });
      price.addEventListener('input', () => { f.max = +price.value; OF.$('#shopPriceOut').textContent = OF.money(f.max); render(); });

      OF.$('#shopGrid').addEventListener('click', (e) => {
        if (e.target.closest('[data-shop-reset]')) { reset(); search.focus(); return; }
        const q = e.target.closest('[data-qv]');
        if (q) { openQV(q.dataset.qv, q.dataset.colour, q); return; }
        const t = e.target.closest('[data-try]');
        if (t) { OF.builder.wear(t.dataset.try, t.dataset.colour); OF.scrollTo('builder'); }
      });

      const qb = OF.$('#qvBody');
      qb.addEventListener('click', (e) => {
        const p = OF.byId[qv.id];
        const c = e.target.closest('[data-qv-colour]');
        if (c) { qv.colour = c.dataset.colour; renderQV(`[data-colour="${qv.colour}"]`); return; }
        const s = e.target.closest('[data-qv-size]');
        if (s) { qv.size = s.dataset.qvSize; OF.rememberSize(p, qv.size); renderQV(`[data-qv-size="${qv.size}"]`); return; }
        if (e.target.closest('[data-qv-add]')) {
          if (!qv.size) {
            OF.$('#qvErr').textContent = 'Choose a size first.';
            const first = OF.$('.size-btn', qb); if (first) first.focus();
            return;
          }
          OF.cart.add(p.id, qv.colour, qv.size);
          OF.$('#qvErr').textContent = '';
          const btn = OF.$('[data-qv-add]', qb);
          btn.textContent = 'Added. Add another?';
          return;
        }
        if (e.target.closest('[data-qv-try]')) {
          OF.builder.wear(p.id, qv.colour);
          OF.modal.close(OF.$('#quickView'));
          OF.scrollTo('builder');
        }
      });
      qb.addEventListener('keydown', (e) => {
        const s = e.target.closest('[data-qv-size]');
        if (!s || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
        const p = OF.byId[qv.id];
        let i = p.sizes.indexOf(s.dataset.qvSize);
        i = (i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + p.sizes.length) % p.sizes.length;
        qv.size = p.sizes[i]; OF.rememberSize(p, qv.size);
        renderQV(`[data-qv-size="${qv.size}"]`);
        e.preventDefault();
      });
      renderCollections();
      render();
    }
  };
})();
