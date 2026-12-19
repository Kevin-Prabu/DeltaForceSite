const state = {
  mode: 'operations',
  category: 'All',
  tier: 'All',
  search: '',
  sort: 'priority',
  view: 'grid',
  opClass: 'All',
  weapons: [],
  operators: [],
  seasons: [],
  items: []
};

const els = {
  body: document.body,
  modeEyebrow: document.getElementById('mode-eyebrow'),
  modeTitle: document.getElementById('mode-title'),
  modeDesc: document.getElementById('mode-desc'),
  modePill: document.getElementById('active-mode-pill'),
  topPicksSub: document.getElementById('top-picks-sub'),
  topPicksGrid: document.getElementById('top-picks-grid'),
  kpiTotal: document.getElementById('kpi-total'),
  kpiSplus: document.getElementById('kpi-splus'),
  kpiDb: document.getElementById('kpi-db'),
  kpiDbLabel: document.getElementById('kpi-db-label'),
  resultsCount: document.getElementById('results-count'),
  weaponGrid: document.getElementById('weapon-grid'),
  weaponTableWrap: document.getElementById('weapon-table-wrap'),
  weaponTableBody: document.getElementById('weapon-table-body'),
  searchInput: document.getElementById('search-input'),
  tierFilter: document.getElementById('tier-filter'),
  sortSelect: document.getElementById('sort-select'),
  modal: document.getElementById('weapon-modal'),
  modalContent: document.getElementById('modal-content'),
  modalClose: document.getElementById('modal-close'),
  toast: document.getElementById('toast'),
  operatorsGrid: document.getElementById('operators-grid'),
  seasonsGrid: document.getElementById('seasons-grid'),
  itemsGrid: document.getElementById('items-grid')
};

function tierClass(tier) {
  return tier === 'S+' ? 'tier-Splus' : `tier-${tier}`;
}

function fmtAlloy(val) {
  if (!val) return 'Free / Unlock';
  return `${Number(val).toLocaleString()} Alloy`;
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.add('hidden'), 2000);
}

async function copyCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    showToast(`Copied share code!`);
  } catch {
    showToast(`Code: ${code}`);
  }
}

function updateModeBanner() {
  els.body.dataset.mode = state.mode;
  document.querySelectorAll('.mode-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === state.mode);
  });

  if (state.mode === 'operations') {
    els.modeEyebrow.textContent = 'HAZARD OPERATIONS · EXTRACTION META';
    els.modeTitle.textContent = 'What to Take Into Your Next Raid';
    els.modeDesc.textContent = 'Optimized for armor penetration, survival value, Tekniq Alloy build budgets, and extraction Gunsmith codes.';
    els.modePill.textContent = 'OPERATIONS MODE';
    els.topPicksSub.textContent = 'Best risk-reward and meta extraction guns to prioritize first in Operations.';
  } else {
    els.modeEyebrow.textContent = 'HAVOC WARFARE · LARGE-SCALE MULTIPLAYER META';
    els.modeTitle.textContent = 'Top Meta Loadouts for Warfare';
    els.modeDesc.textContent = 'Optimized for raw TTK, low recoil across long sightlines, multi-kill magazine depth, and fast ADS handling.';
    els.modePill.textContent = 'WARFARE MODE';
    els.topPicksSub.textContent = 'Highest-impact weapons to level up and equip first in Warfare.';
  }
}

async function fetchHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    els.kpiDb.textContent = data.database === 'mysql' ? 'MySQL' : 'SEED';
    els.kpiDbLabel.textContent = data.database === 'mysql' ? 'MySQL Connected' : 'Local Seed Mode';
  } catch {
    els.kpiDb.textContent = 'ERR';
  }
}

async function fetchTopPicks() {
  const res = await fetch(`/api/top-picks?mode=${state.mode}`);
  const data = await res.json();
  renderTopPicks(data.picks || []);
}

async function fetchWeapons() {
  const params = new URLSearchParams({
    mode: state.mode,
    category: state.category,
    tier: state.tier,
    search: state.search,
    sort: state.sort
  });
  const res = await fetch(`/api/weapons?${params.toString()}`);
  const data = await res.json();
  state.weapons = data.weapons || [];

  // Update KPI counts from unfiltered mode query if needed
  if (state.category === 'All' && state.tier === 'All' && !state.search) {
    els.kpiTotal.textContent = state.weapons.length;
    els.kpiSplus.textContent = state.weapons.filter((w) => w.tier === 'S+').length;
    if (window.updateGunsmithWeapons) window.updateGunsmithWeapons(state.weapons);
  }

  els.resultsCount.textContent = `Showing ${state.weapons.length} weapon${state.weapons.length === 1 ? '' : 's'} in ${state.mode.toUpperCase()} mode`;
  renderWeapons();
}

function renderTopPicks(picks) {
  els.topPicksGrid.innerHTML = picks.map((w, i) => `
    <article class="pick-card">
      <div class="pick-rank">#${i + 1} TAKE FIRST · ${w.budget_tier || 'META'}</div>
      <div class="pick-head">
        <div>
          <h3 class="pick-name">${w.name}</h3>
          <div class="pick-cat">${w.category} · ${w.ammo_caliber} · ${state.mode === 'operations' ? fmtAlloy(w.estimated_cost_alloy) : `${w.fire_rate_rpm} RPM`}</div>
        </div>
        <span class="tier-badge ${tierClass(w.tier)}">${w.tier}</span>
      </div>
      <p class="pick-why">${w.why_take_first || w.short_description}</p>
      <div class="pick-actions">
        <button class="btn btn-primary" onclick="openWeaponModal('${w.slug}')">View Build</button>
        <button class="btn btn-ghost" onclick="openInGunsmith('${w.slug}')">Customize</button>
        ${w.share_code ? `<button class="btn btn-ghost" onclick="copyCode('${w.share_code.replace(/'/g, "\\'")}')">Copy</button>` : ''}
      </div>
    </article>
  `).join('');
}

function statBar(label, val, max = 100, suffix = '') {
  const pct = Math.min(100, Math.round((Number(val) / max) * 100));
  return `
    <div class="stat-row">
      <div class="stat-label-line"><span>${label}</span><strong>${val}${suffix}</strong></div>
      <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

function renderWeapons() {
  if (state.view === 'table') {
    els.weaponGrid.classList.add('hidden');
    els.weaponTableWrap.classList.remove('hidden');
    els.weaponTableBody.innerHTML = state.weapons.map((w, idx) => `
      <tr onclick="openWeaponModal('${w.slug}')">
        <td>${idx + 1}</td>
        <td><strong>${w.name}</strong> <span style="color:var(--muted);font-size:10px">${w.season_added}</span></td>
        <td>${w.category}</td>
        <td><span class="tier-badge ${tierClass(w.tier)}">${w.tier}</span></td>
        <td><strong>${w.damage_display}</strong></td>
        <td>${w.range_m}m</td>
        <td>${w.fire_rate_rpm}</td>
        <td>${w.control}</td>
        <td>${w.handling}</td>
        <td>${w.stability}</td>
        <td>${w.accuracy}</td>
        <td>${w.capacity}</td>
        <td>${w.muzzle_velocity}</td>
        <td>${w.ammo_caliber}</td>
        <td style="color:var(--accent)">${w.recommended_role}</td>
      </tr>
    `).join('');
    return;
  }

  els.weaponTableWrap.classList.add('hidden');
  els.weaponGrid.classList.remove('hidden');
  els.weaponGrid.innerHTML = state.weapons.map((w) => `
    <article class="weapon-card" onclick="openWeaponModal('${w.slug}')">
      <div class="wc-top">
        <div>
          <h3 class="wc-name">${w.name}</h3>
          <div class="wc-meta">${w.category} · ${w.season_added} · ${w.ammo_caliber}</div>
        </div>
        <span class="tier-badge ${tierClass(w.tier)}">${w.tier}</span>
      </div>
      <div class="wc-role">${w.recommended_role}</div>
      <div class="stat-bars">
        ${statBar('Damage', w.damage_display === String(w.damage) ? w.damage : w.damage_display, w.damage > 115 ? 280 : 115)}
        ${statBar('Range', w.range_m, 125, 'm')}
        ${statBar('Control', w.control, 80)}
        ${statBar('Handling', w.handling, 80)}
        ${statBar('Stability', w.stability, 85)}
        ${statBar('Accuracy', w.accuracy, 85)}
      </div>
      <div class="wc-foot">
        <span>${w.fire_rate_rpm} RPM · ${w.capacity}rd · ${w.muzzle_velocity}m/s</span>
        <span>${state.mode === 'operations' ? fmtAlloy(w.estimated_cost_alloy) : w.fire_mode}</span>
      </div>
    </article>
  `).join('');
}

function diffSpan(a, b) {
  const d = Number(a) - Number(b);
  if (d === 0) return '';
  return d > 0 ? `<span class="delta-pos">(+${d})</span>` : `<span class="delta-neg">(${d})</span>`;
}

async function openWeaponModal(slug) {
  const res = await fetch(`/api/weapons/${slug}`);
  if (!res.ok) return;
  const w = await res.json();
  const s = w.stats[state.mode];
  const otherMode = state.mode === 'operations' ? 'warfare' : 'operations';
  const o = w.stats[otherMode];
  const l = w.loadouts[state.mode] || {};
  const attachments = l.attachments || {};

  els.modalContent.innerHTML = `
    <div class="modal-header">
      <div class="hero-eyebrow">${w.category.toUpperCase()} · ${w.season_added} · ${s.ammo_caliber}</div>
      <h2 class="modal-title" id="modal-title">${w.name} <span class="tier-badge ${tierClass(s.tier)}" style="vertical-align:middle">${s.tier}</span></h2>
      <div class="modal-sub">${w.short_description}</div>
    </div>

    <div class="section-header" style="margin-bottom:6px">
      <h3 style="margin:0;font-family:var(--font-display);font-size:21px">Recommended ${state.mode.toUpperCase()} Loadout: ${l.build_name || 'Meta Build'}</h3>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="tag">${l.budget_tier || 'Meta'} · ${l.playstyle || s.recommended_role}</span>
        <button class="btn btn-primary" onclick="openInGunsmith('${w.slug}')">Customize in Gunsmith</button>
      </div>
    </div>

    ${l.share_code ? `
      <div class="share-box">
        <div>
          <div style="font-size:10px;color:var(--muted);font-family:var(--font-mono);margin-bottom:2px">LOADOUT SHARE CODE (IMPORT IN GUNSMITH)</div>
          <div class="share-code">${l.share_code}</div>
        </div>
        <button class="btn btn-primary" onclick="copyCode('${l.share_code.replace(/'/g, "\\'")}')">Copy Code</button>
      </div>
    ` : ''}

    <div class="attach-grid">
      ${Object.entries(attachments).map(([slot, name]) => `
        <div class="attach-item">
          <div class="attach-slot">${slot}</div>
          <div class="attach-name">${name}</div>
        </div>
      `).join('')}
    </div>

    ${l.notes ? `<p style="font-size:13px;color:var(--muted);margin-top:-6px"><strong style="color:var(--text)">Build Tip:</strong> ${l.notes}</p>` : ''}

    <h3 style="margin:20px 0 8px;font-family:var(--font-display);font-size:21px">Operations vs. Warfare Stats Comparison</h3>
    <table class="compare-table">
      <thead>
        <tr>
          <th>Stat</th>
          <th>${state.mode.toUpperCase()} (Active)</th>
          <th>${otherMode.toUpperCase()}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Tier</td><td><span class="tier-badge ${tierClass(s.tier)}">${s.tier}</span></td><td><span class="tier-badge ${tierClass(o.tier)}">${o.tier}</span></td></tr>
        <tr><td>Damage</td><td><strong>${s.damage_display}</strong> ${diffSpan(s.damage, o.damage)}</td><td>${o.damage_display}</td></tr>
        <tr><td>Effective Range</td><td><strong>${s.range_m} m</strong> ${diffSpan(s.range_m, o.range_m)}</td><td>${o.range_m} m</td></tr>
        <tr><td>Control (Recoil)</td><td><strong>${s.control}</strong> ${diffSpan(s.control, o.control)}</td><td>${o.control}</td></tr>
        <tr><td>Handling (ADS/Speed)</td><td><strong>${s.handling}</strong> ${diffSpan(s.handling, o.handling)}</td><td>${o.handling}</td></tr>
        <tr><td>Stability</td><td><strong>${s.stability}</strong> ${diffSpan(s.stability, o.stability)}</td><td>${o.stability}</td></tr>
        <tr><td>Accuracy (Hip-Fire)</td><td><strong>${s.accuracy}</strong> ${diffSpan(s.accuracy, o.accuracy)}</td><td>${o.accuracy}</td></tr>
        <tr><td>Fire Rate</td><td><strong>${s.fire_rate_rpm} RPM</strong></td><td>${o.fire_rate_rpm} RPM</td></tr>
        <tr><td>Capacity / Fire Mode</td><td><strong>${s.capacity} rd</strong> · ${s.fire_mode}</td><td>${o.capacity} rd · ${o.fire_mode}</td></tr>
        <tr><td>Muzzle Velocity</td><td><strong>${s.muzzle_velocity} m/s</strong></td><td>${o.muzzle_velocity} m/s</td></tr>
        <tr><td>Recommended Role</td><td style="color:var(--accent)">${s.recommended_role}</td><td>${o.recommended_role}</td></tr>
        <tr><td>Why Take First</td><td>${s.why_take_first}</td><td>${o.why_take_first}</td></tr>
        <tr><td>Est. Operations Cost</td><td colspan="2">${fmtAlloy(w.stats.operations.estimated_cost_alloy)}</td></tr>
      </tbody>
    </table>
  `;
  els.modal.classList.remove('hidden');
}

async function fetchSupplementary() {
  const [opRes, seRes, itRes] = await Promise.all([
    fetch('/api/operators'),
    fetch('/api/seasons'),
    fetch('/api/items')
  ]);
  state.operators = (await opRes.json()).operators || [];
  state.seasons = (await seRes.json()).seasons || [];
  state.items = (await itRes.json()).items || [];
  renderOperators();
  renderSeasons();
  renderItems();
}

function renderOperators() {
  const list = state.opClass === 'All'
    ? state.operators
    : state.operators.filter((o) => o.class === state.opClass);
  els.operatorsGrid.innerHTML = list.map((o) => `
    <article class="info-card">
      <span class="tag">${o.class} · ${o.season_added}</span>
      <h3>${o.name}</h3>
      <div style="font-size:12px;color:var(--muted)">${o.real_name} · ${o.division}</div>
      <p><strong style="color:var(--text)">Gear:</strong> ${o.tactical_gear}</p>
      <p><strong style="color:var(--text)">Best Weapons:</strong> ${o.best_categories}</p>
    </article>
  `).join('');
}

function renderSeasons() {
  els.seasonsGrid.innerHTML = state.seasons.map((s) => `
    <article class="info-card">
      <span class="tag">${s.code} · ${s.release_year}</span>
      <h3>${s.name}</h3>
      <p><strong style="color:var(--text)">Highlights:</strong> ${s.highlight_weapons}</p>
      <p>${s.summary}</p>
    </article>
  `).join('');
}

function renderItems() {
  els.itemsGrid.innerHTML = state.items.map((it) => `
    <article class="info-card">
      <span class="tag">${it.item_type} · Lv.${it.quality}</span>
      <h3>${it.name}</h3>
      <div style="font-family:var(--font-mono);color:var(--accent);font-size:12px">${fmtAlloy(it.avg_price_alloy)}</div>
      <p>${it.description}</p>
    </article>
  `).join('');
}

// Event bindings
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    updateModeBanner();
    fetchTopPicks();
    fetchWeapons();
  });
});

document.querySelectorAll('.nav-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.nav-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
  });
});

document.querySelectorAll('#category-pills .pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('#category-pills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    state.category = pill.dataset.category;
    fetchWeapons();
  });
});

document.querySelectorAll('#operator-class-pills .pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('#operator-class-pills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    state.opClass = pill.dataset.class;
    renderOperators();
  });
});

els.tierFilter.addEventListener('change', (e) => {
  state.tier = e.target.value;
  fetchWeapons();
});

els.sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  fetchWeapons();
});

let searchTimer;
els.searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.search = e.target.value;
    fetchWeapons();
  }, 150);
});

document.getElementById('view-grid').addEventListener('click', () => {
  state.view = 'grid';
  document.getElementById('view-grid').classList.add('active');
  document.getElementById('view-table').classList.remove('active');
  renderWeapons();
});
document.getElementById('view-table').addEventListener('click', () => {
  state.view = 'table';
  document.getElementById('view-table').classList.add('active');
  document.getElementById('view-grid').classList.remove('active');
  renderWeapons();
});

els.modalClose.addEventListener('click', () => els.modal.classList.add('hidden'));
els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) els.modal.classList.add('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') els.modal.classList.add('hidden');
});

// Expose modal & copy helpers globally
window.openWeaponModal = openWeaponModal;
window.copyCode = copyCode;

// Initialize
updateModeBanner();
fetchHealth();
fetchTopPicks();
fetchWeapons();
fetchSupplementary();
