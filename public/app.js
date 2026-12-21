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
    if (res.ok) {
      els.kpiDb.textContent = 'LIVE';
      els.kpiDbLabel.textContent = 'Status';
    } else {
      els.kpiDb.textContent = 'OFFLINE';
      els.kpiDbLabel.textContent = 'Status';
    }
  } catch {
    els.kpiDb.textContent = 'OFFLINE';
    els.kpiDbLabel.textContent = 'Status';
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

  const imgSrc = window.getWeaponImage ? window.getWeaponImage(w) : '/images/weapons/m4a1.webp';

  els.modalContent.innerHTML = `
    <div class="modal-weapon-hero">
      <img src="${imgSrc}" alt="${w.name}" class="modal-weapon-img" />
      <div class="modal-weapon-vignette"></div>
      <div class="modal-weapon-overlay">
        <div class="hero-eyebrow">${w.category.toUpperCase()} · ${w.season_added} · ${s.ammo_caliber}</div>
        <h2 class="modal-title" id="modal-title">${w.name} <span class="tier-badge ${tierClass(s.tier)}" style="vertical-align:middle">${s.tier}</span></h2>
      </div>
    </div>
    <div class="modal-header">
      <div class="modal-sub">${w.short_description}</div>
    </div>

    <div class="section-header" style="margin-bottom:6px">
      <h3 style="margin:0;font-family:var(--font-display);font-size:21px">Recommended ${state.mode.toUpperCase()} Loadout: ${l.build_name || 'Meta Build'}</h3>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="tag">${l.budget_tier || 'Meta'} · ${l.playstyle || s.recommended_role}</span>
        <button class="btn btn-primary" onclick="openInGunsmith('${w.slug}')">Customize in Gunsmith</button>
      </div>
    </div>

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

const OPERATOR_DETAILS = {
  'd-wolf': {
    gadgets: [
      { slot: 'Ultimate', name: 'Motorized Exoskeleton', desc: 'Boosts sprint speed, enables tactical slides, and grants temporary HP recovery on knockdowns.' },
      { slot: 'Tactical', name: 'Triple Blaster', desc: 'Wrist-mounted triple grenade launcher that sticks to vehicles and cracks fortified cover.' },
      { slot: 'Utility', name: 'Tactical Smoke Grenade', desc: 'Deploys a quick smoke screen for aggressive entry pushes or revives.' }
    ],
    lore: 'Former special operations soldier Kai Silva recruits with G.T.I. North America Division. Known for his fearless frontline style, he relies on bleeding-edge powered exoskeleton tech to break enemy defenses and lead squad assaults.'
  },
  'vyron': {
    gadgets: [
      { slot: 'Ultimate', name: 'QLL32 Crouching Tiger', desc: 'Launches a compressed-air shell that knocks enemies down and disorients tight squads.' },
      { slot: 'Tactical', name: 'Dynamic Propulsion', desc: 'Jet-assisted directional dash allowing rapid escapes, peeks, and vertical repositioning.' },
      { slot: 'Utility', name: 'Magnetic Bomb', desc: 'Throwable sticky explosive effective against armored targets and vehicles.' }
    ],
    lore: 'Wang Yuhao, a gifted G.T.I. Asia Division pilot and assault specialist, turned his experimental propulsion harness into an unmatched CQB mobility tool for high-risk extraction raids.'
  },
  'nox': {
    gadgets: [
      { slot: 'Ultimate', name: 'Silent Assault', desc: 'Activates acoustic dampening that muffles footsteps and disrupts enemy tracking.' },
      { slot: 'Tactical', name: 'Tactical Flash', desc: 'Directional stun grenade that blinds defenders holding tight angles.' },
      { slot: 'Passive', name: 'Deep Wound', desc: 'Wounds inflicted by Nox slow enemy healing and revive speeds.' }
    ],
    lore: 'A shadowy independent operative, Hélie de Montbel specializes in silent night raids and surgical flanking strikes. Few teammates know his true allegiance, only that his targets vanish without warning.'
  },
  'tempest': {
    gadgets: [
      { slot: 'Ultimate', name: 'Emergency Evasion Anchor', desc: 'Deploys a tether beacon allowing instant snap-back extraction from lethal firefights.' },
      { slot: 'Tactical', name: 'Auxiliary Spine', desc: 'Biomechanical boost enhancing agility, sprint-to-fire responsiveness, and reload speed.' },
      { slot: 'Utility', name: 'Drill Charge', desc: 'Breaches thin walls and cover to flush entrenched defenders.' }
    ],
    lore: 'Claire Ann Byers once led high-security tactical teams inside Haavk Security Department before breaking rank. Her experimental spinal rig lets her take risks no ordinary operator could survive.'
  },
  'martelo': {
    gadgets: [
      { slot: 'Ultimate', name: 'Kinetic Breaching Shield', desc: 'Heavy shock shield built to smash barricades and absorb frontal fire during pushes.' },
      { slot: 'Tactical', name: 'Breaching Charge', desc: 'Focused shaped charge that shatters reinforced doors and stuns nearby foes.' },
      { slot: 'Utility', name: 'Concussion Grenade', desc: 'Disorients room defenders right before entry.' }
    ],
    lore: 'Hailing from G.T.I. South America Division, Veronica Cardozo earned the callsign Martelo ("Hammer") for cracking impossible strongholds in urban counter-insurgency operations.'
  },
  'stinger': {
    gadgets: [
      { slot: 'Ultimate', name: 'Hive-Tech Pistol', desc: 'Fires healing nano-drones that lock onto injured teammates and restore health over time.' },
      { slot: 'Tactical', name: 'Smokescreen Drone', desc: 'Releases a steerable line of thick tactical smoke to conceal pushes and revives.' },
      { slot: 'Passive', name: 'Expert Medic', desc: 'Revives downed allies faster with extra restored health.' }
    ],
    lore: 'Roy Smee serves as the backbone of G.T.I. Europe Division squads. A veteran combat medic, he pairs field-tested grit with automated nano-healing tech to keep his team alive under relentless fire.'
  },
  'toxik': {
    gadgets: [
      { slot: 'Ultimate', name: 'Dragonfly Swarm', desc: 'Deploys an autonomous drone cloud that weakens enemy vision, hearing, and max HP.' },
      { slot: 'Tactical', name: 'Adrenaline Boost', desc: 'Buffs nearby allies’ handling speed, recoil control, and pain tolerance.' },
      { slot: 'Utility', name: 'Blinding Gas', desc: 'Denies narrow corridors and forces enemies out of cover.' }
    ],
    lore: 'Zoya Pomchenkova is a bio-tactical researcher turned field operator for G.T.I. Europe Division. Her swarm technology turns chokepoints into suffocating traps while energizing her own squad.'
  },
  'vlinder': {
    gadgets: [
      { slot: 'Ultimate', name: 'Medical Support Drone', desc: 'Autonomous hovering pod that heals and shields nearby squadmates continuously.' },
      { slot: 'Tactical', name: 'Stim Beacon', desc: 'Drops a localized recovery station ideal for holding extraction elevators.' },
      { slot: 'Passive', name: 'Rapid Triage', desc: 'Shares partial healing energy when reviving teammates.' }
    ],
    lore: 'Lina Van der Meer joined G.T.I. Europe Division to bring non-invasive drone medicine to the frontlines. Calm under siege, she coordinates squad sustain during prolonged objective holds.'
  },
  'shepherd': {
    gadgets: [
      { slot: 'Ultimate', name: 'Sonic Paralysis', desc: 'Launches an acoustic drone that emits shockwaves slowing enemy movement and fire rate.' },
      { slot: 'Tactical', name: 'Sonic Trap', desc: 'Proximity mine that triggers a concussive blast and reveals pushers.' },
      { slot: 'Utility', name: 'Frag Grenade', desc: 'Classic high-explosive grenade for clearing fortified positions.' }
    ],
    lore: 'Terry Musa commands defensive zones for G.T.I. Africa Division. Using industrial-grade sonic disruption gear, he turns open lanes and loot rooms into deadly ambushes.'
  },
  'uluru': {
    gadgets: [
      { slot: 'Ultimate', name: 'Loitering Munition', desc: 'Pilotable FPV strike drone that splits into cluster sub-munitions on impact.' },
      { slot: 'Tactical', name: 'Quickset Cover', desc: 'Deploys instant spray-foam concrete barricades to block sightlines or hold extracts.' },
      { slot: 'Utility', name: 'Incendiary Grenade', desc: 'Burns out entrenched defenders and denies revives.' }
    ],
    lore: 'David Fletcher brings outback pragmatism to G.T.I. Oceania Division. Whether fabricating instant cover under fire or guiding loitering drones behind enemy lines, he controls the tempo of every fight.'
  },
  'sineva': {
    gadgets: [
      { slot: 'Ultimate', name: 'EOD Ballistic Shield', desc: 'Full-body reinforced shield with viewing slit and bash attack to push corners safely.' },
      { slot: 'Tactical', name: 'Razor Wire', desc: 'Deploys steel concertina wire that slows and damages rushing enemies.' },
      { slot: 'Utility', name: 'Grapple Hook Gun', desc: 'Pulls downed teammates to safety or yanks exposed foes out of cover.' }
    ],
    lore: 'Alexei Petrov is a veteran EOD specialist in G.T.I. Europe Division. Built like a fortress, he excels at locking down choke points and rescuing pinned-down teammates.'
  },
  'gizmo': {
    gadgets: [
      { slot: 'Ultimate', name: 'Auto-Turret Drone', desc: 'Deploys a compact automated sentry that tracks and suppresses flanking enemies.' },
      { slot: 'Tactical', name: 'Repair & Fortify Tool', desc: 'Restores friendly vehicles and strengthens deployed gadgets.' },
      { slot: 'Utility', name: 'EMP Grenade', desc: 'Temporarily disables enemy electronics, scopes, and deployables.' }
    ],
    lore: 'Marco Vance is an inventor and combat engineer with G.T.I. North America Division. His field-rigged turrets and vehicle repair kits keep allied squads dominating large-scale Warfare battles.'
  },
  'luna': {
    gadgets: [
      { slot: 'Ultimate', name: 'Volt Arrow', desc: 'Fires an electrified arrow that arcs lightning across clustered enemies and blocks pushes.' },
      { slot: 'Tactical', name: 'Recon Arrow', desc: 'Scans the impact area in pulses, highlighting enemy silhouettes for the entire squad.' },
      { slot: 'Passive', name: 'Hunter’s Mark', desc: 'Damaging enemies briefly reveals their position to nearby allies.' }
    ],
    lore: 'A former Olympic archer and G.T.I. Asia Division scout, Luna Kim combines surgical bowcraft with high-tech sensor arrows to map entire compounds before her team fires a shot.'
  },
  'hackclaw': {
    gadgets: [
      { slot: 'Ultimate', name: 'Signal Decoder', desc: 'Intercepts nearby electronic signatures and exposes enemy armor levels and positions.' },
      { slot: 'Tactical', name: 'Flash Drone', desc: 'Silent autonomous drone that tracks enemies and triggers a blinding flash.' },
      { slot: 'Utility', name: 'Data Knife', desc: 'Silent throwing blade that disables gadgets and drops targets quietly.' }
    ],
    lore: 'Mai Xiaowen is G.T.I. Asia Division’s premier cyber-warfare operative. She dismantles enemy intelligence networks from the shadows, making her invaluable in high-stakes extraction runs.'
  },
  'raptor': {
    gadgets: [
      { slot: 'Ultimate', name: 'Thermal Tracker', desc: 'Activates high-contrast thermal imaging to spot enemies through smoke and foliage.' },
      { slot: 'Tactical', name: 'EMP Dart', desc: 'Long-range dart that jams enemy optics, drones, and active abilities.' },
      { slot: 'Passive', name: 'Eagle Eye', desc: 'Extended spotting range while aiming down sights with DMRs or Sniper Rifles.' }
    ],
    lore: 'Soren Lindqvist patrols frozen borders for G.T.I. Europe Division. A patient marksman and tracker, he specializes in counter-sniping and exposing stealth flankers across long sightlines.'
  }
};

function openOperatorModal(slug) {
  const o = state.operators.find((op) => op.slug === slug);
  if (!o) return;
  const details = OPERATOR_DETAILS[slug] || {
    gadgets: [{ slot: 'Tactical Gear', name: o.tactical_gear, desc: 'Primary signature equipment used in Operations & Warfare.' }],
    lore: `${o.name} (${o.real_name}) serves with ${o.division} as a ${o.class} specialist, favoring ${o.best_categories}.`
  };

  els.modalContent.innerHTML = `
    <div class="modal-header">
      <div class="hero-eyebrow">${o.class.toUpperCase()} CLASS · ${o.division.toUpperCase()}</div>
      <h2 class="modal-title" id="modal-title">${o.name}</h2>
      <div class="modal-sub">${o.real_name} · Best Weapons: <strong style="color:var(--accent)">${o.best_categories}</strong></div>
    </div>

    <div class="info-card" style="border-left:3px solid var(--accent);margin-bottom:16px">
      <span class="gs-label">BACKGROUND &amp; LORE</span>
      <p style="color:var(--text);font-size:14px;line-height:1.55;margin:0">${details.lore}</p>
    </div>

    <h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:21px">Gadgets &amp; Abilities</h3>
    <div class="attach-grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
      ${details.gadgets.map((g) => `
        <div class="attach-item" style="padding:12px">
          <div class="attach-slot" style="color:var(--accent)">${g.slot}</div>
          <div class="attach-name" style="font-size:14px;margin-bottom:4px">${g.name}</div>
          <div style="font-size:12px;color:var(--muted);line-height:1.45">${g.desc}</div>
        </div>
      `).join('')}
    </div>
  `;
  els.modal.classList.remove('hidden');
}
window.openOperatorModal = openOperatorModal;

function renderOperators() {
  const list = state.opClass === 'All'
    ? state.operators
    : state.operators.filter((o) => o.class === state.opClass);
  els.operatorsGrid.innerHTML = list.map((o) => {
    const details = OPERATOR_DETAILS[o.slug] || {
      gadgets: [{ slot: 'Gear', name: o.tactical_gear, desc: 'Primary signature equipment.' }],
      lore: `${o.name} (${o.real_name}) serves with ${o.division} as a ${o.class} specialist.`
    };
    return `
      <div class="operator-flip-card" onclick="this.classList.toggle('is-flipped')" role="button" tabindex="0" aria-label="Flip ${o.name} card">
        <div class="op-card-inner">
          <!-- FRONT -->
          <article class="info-card op-card-front">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="tag">${o.class}</span>
              <span class="op-flip-hint">Click to pull &amp; flip ↻</span>
            </div>
            <h3>${o.name}</h3>
            <div style="font-size:12px;color:var(--muted)">${o.real_name} · ${o.division}</div>
            <p><strong style="color:var(--text)">Gear:</strong> ${o.tactical_gear}</p>
            <p><strong style="color:var(--text)">Best Weapons:</strong> ${o.best_categories}</p>
          </article>

          <!-- BACK -->
          <article class="info-card op-card-back">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="tag">${o.name} · DOSSIER</span>
              <button type="button" class="op-expand-btn" onclick="event.stopPropagation(); openOperatorModal('${o.slug}')">Full View ↗</button>
            </div>
            <p class="op-back-lore">${details.lore}</p>
            <div class="op-back-gadgets">
              ${details.gadgets.map((g) => `
                <div class="op-back-gadget">
                  <span class="op-gadget-slot">${g.slot}:</span> <strong>${g.name}</strong>
                </div>
              `).join('')}
            </div>
            <div class="op-flip-hint" style="margin-top:auto;padding-top:8px">Click card to flip back ↺</div>
          </article>
        </div>
      </div>
    `;
  }).join('');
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
