// Delta Force Gunsmith Builder — Live attachment customization, dynamic SVG preview, and stat delta engine

const ATTACHMENTS = {
  muzzle: [
    { id: 'stock', name: 'Standard / None', cost: 0, stats: {} },
    { id: 'flash', name: 'Practical Flash Hider', cost: 14000, stats: { control: 3, stability: 2, handling: -1 } },
    { id: 'sandstorm', name: 'Sandstorm Vertical Compensator', cost: 68000, stats: { control: 12, stability: 4, handling: -3, accuracy: -1 } },
    { id: 'bastion', name: 'Bastion Horizontal Compensator', cost: 52000, stats: { control: 7, stability: 10, handling: -2 } },
    { id: 'suppressor', name: 'Practical Suppressor', cost: 48000, stats: { control: 6, stability: 5, range_m: 4, muzzle_velocity: 20, handling: -4 } },
    { id: 'adv_supp', name: 'Advanced Multi-Caliber Suppressor', cost: 92000, stats: { control: 9, stability: 8, range_m: 8, muzzle_velocity: 45, handling: -5, accuracy: 2 } }
  ],
  barrel: [
    { id: 'stock', name: 'Standard Barrel', cost: 0, stats: {} },
    { id: 'cqb', name: 'Short CQB Barrel', cost: 28000, stats: { handling: 9, accuracy: 5, range_m: -6, muzzle_velocity: -45, control: -4 } },
    { id: 'long', name: 'Extended Precision Barrel', cost: 58000, stats: { range_m: 10, muzzle_velocity: 75, control: 6, stability: 5, handling: -7 } },
    { id: 'heavy', name: 'Heavy Tactical Barrel', cost: 84000, stats: { damage: 2, range_m: 14, muzzle_velocity: 110, control: 9, stability: 7, handling: -10 } }
  ],
  foregrip: [
    { id: 'none', name: 'None', cost: 0, stats: {} },
    { id: 'angled', name: 'Angled Hand Stop', cost: 22000, stats: { handling: 5, stability: 3, control: 2 } },
    { id: 'rk0', name: 'RK-0 Vertical Foregrip', cost: 38000, stats: { control: 8, stability: 4, handling: -2 } },
    { id: 'bevel', name: 'Secret Order Bevel Foregrip', cost: 74000, stats: { control: 11, stability: 9, accuracy: 2, handling: -2 } },
    { id: 'phase', name: 'Phase Combat Foregrip', cost: 44000, stats: { control: 6, stability: 8, handling: 2 } },
    { id: 'bipod', name: 'Heavy Tactical Bipod', cost: 40000, stats: { control: 7, stability: 12, handling: -5 } }
  ],
  optic: [
    { id: 'iron', name: 'Iron Sights', cost: 0, stats: { handling: 2 } },
    { id: 'mini_rd', name: 'Mini Red Dot', cost: 16000, stats: { handling: -1, accuracy: 3 } },
    { id: 'panoramic', name: 'Panoramic Red Dot', cost: 26000, stats: { handling: -1, control: 2, accuracy: 3 } },
    { id: 'vmx', name: 'VMX Combat Sight', cost: 34000, stats: { range_m: 2, stability: 3, handling: -2 } },
    { id: 'scope_2x', name: '2x Tactical Scope', cost: 42000, stats: { range_m: 5, stability: 4, handling: -3 } },
    { id: 'lpvo', name: 'LPVO 1-6x Variable', cost: 78000, stats: { range_m: 10, stability: 6, handling: -5 } },
    { id: 'sniper', name: '5-20x Sniper Scope', cost: 115000, stats: { range_m: 18, stability: 8, handling: -8 } }
  ],
  magazine: [
    { id: 'std', name: 'Standard Magazine', cost: 0, stats: {} },
    { id: 'fast', name: 'Fast-Draw Lightweight Mag', cost: 24000, stats: { handling: 6, accuracy: 2, capacity_add: 0 } },
    { id: 'ext', name: 'Extended Magazine', cost: 42000, stats: { capacity_pct: 0.5, handling: -4, stability: -1 } },
    { id: 'drum', name: 'High-Capacity Drum Mag', cost: 88000, stats: { capacity_pct: 1.0, handling: -9, stability: -3, accuracy: -2 } }
  ],
  stock: [
    { id: 'std', name: 'Standard Stock', cost: 0, stats: {} },
    { id: 'skeleton', name: 'Skeleton Light Stock', cost: 26000, stats: { handling: 8, accuracy: 3, control: -3, stability: -2 } },
    { id: 'light416', name: '416 Light Stock', cost: 36000, stats: { handling: 6, control: 4, stability: 2 } },
    { id: 'pt3', name: 'PT-3 Tactical Stock', cost: 64000, stats: { control: 9, stability: 8, handling: -2 } },
    { id: 'ur_spec', name: 'UR Spec Ops Stock', cost: 58000, stats: { control: 7, stability: 7, handling: 2 } },
    { id: 'cheek', name: 'Precision Cheek Stock', cost: 52000, stats: { stability: 12, control: 4, handling: -4 } }
  ],
  laser: [
    { id: 'none', name: 'None', cost: 0, stats: {} },
    { id: 'green', name: 'Compact Green Laser', cost: 18000, stats: { accuracy: 8, handling: 2 } },
    { id: 'dbal', name: 'DBAL-X2 Tactical Laser', cost: 45000, stats: { accuracy: 14, handling: 4, stability: 2 } },
    { id: 'combo', name: 'Laser + Flashlight Combo', cost: 32000, stats: { accuracy: 10, handling: 1, control: 1 } }
  ]
};

const SLOT_LABELS = [
  { key: 'muzzle', label: 'Muzzle' },
  { key: 'barrel', label: 'Barrel' },
  { key: 'foregrip', label: 'Foregrip / Underbarrel' },
  { key: 'optic', label: 'Optic / Sight' },
  { key: 'magazine', label: 'Ammo / Magazine' },
  { key: 'stock', label: 'Stock' },
  { key: 'laser', label: 'Tactical / Laser' }
];

const gunsmithState = {
  weapons: [],
  selectedCategory: 'All',
  selectedSlug: 'm4a1',
  slots: {
    muzzle: 'stock',
    barrel: 'stock',
    foregrip: 'none',
    optic: 'iron',
    magazine: 'std',
    stock: 'std',
    laser: 'none'
  }
};

const GUNSMITH_CATEGORY_ORDER = [
  'Assault Rifle',
  'SMG',
  'LMG',
  'Shotgun',
  'Marksman Rifle',
  'Sniper Rifle',
  'Pistol',
  'Special'
];

function getAttachment(slotKey, id) {
  return (ATTACHMENTS[slotKey] || []).find((a) => a.id === id) || ATTACHMENTS[slotKey][0];
}

function getSelectedWeapon() {
  return gunsmithState.weapons.find((w) => w.slug === gunsmithState.selectedSlug) || gunsmithState.weapons[0] || null;
}

function getWeaponImage(weapon) {
  if (!weapon) return '/images/weapons/m4a1.webp';
  const exact = {
    'm4a1': '/images/weapons/m4a1.webp',
    'ci-19': '/images/weapons/ci-19.webp',
    'ak-12': '/images/weapons/ak-12.webp',
    'qbz95-1': '/images/weapons/qbz95-1.webp',
    'smg-45': '/images/weapons/smg-45.webp',
    'sr-3m': '/images/weapons/sr-3m.webp',
    'awm': '/images/weapons/awm.webp',
    'r93': '/images/weapons/r93.webp',
    '725-double-barrel': '/images/weapons/725-double-barrel.webp'
  };
  if (exact[weapon.slug]) return exact[weapon.slug];
  if (weapon.category === 'SMG' || weapon.category === 'Pistol') return weapon.slug === 'as-val' ? '/images/weapons/sr-3m.webp' : '/images/weapons/smg-45.webp';
  if (weapon.category === 'Shotgun') return '/images/weapons/725-double-barrel.webp';
  if (weapon.category === 'Sniper Rifle') return '/images/weapons/awm.webp';
  if (weapon.category === 'Marksman Rifle') return '/images/weapons/r93.webp';
  if (weapon.slug === 'akm' || weapon.slug === 'pkm') return '/images/weapons/ak-12.webp';
  if (['aug','rm277','mdr'].includes(weapon.slug)) return '/images/weapons/qbz95-1.webp';
  if (['scar-h','m7','k437','mcx-lt'].includes(weapon.slug)) return '/images/weapons/ci-19.webp';
  return '/images/weapons/m4a1.webp';
}

function renderWeaponStage(weapon, slots) {
  const imgSrc = getWeaponImage(weapon);
  const pins = [
    { key: 'stock', label: 'Stock', x: '17%', y: '56%', defaultId: 'std' },
    { key: 'optic', label: 'Optic', x: '43%', y: '27%', defaultId: 'iron' },
    { key: 'magazine', label: 'Magazine', x: '46%', y: '74%', defaultId: 'std' },
    { key: 'foregrip', label: 'Foregrip', x: '62%', y: '66%', defaultId: 'none' },
    { key: 'laser', label: 'Laser', x: '67%', y: '34%', defaultId: 'none' },
    { key: 'barrel', label: 'Barrel', x: '77%', y: '48%', defaultId: 'stock' },
    { key: 'muzzle', label: 'Muzzle', x: '89%', y: '44%', defaultId: 'stock' }
  ];

  return `
    <div class="gs-stage">
      <img src="${imgSrc}" alt="${weapon.name} studio render" class="gs-weapon-img" />
      <div class="gs-stage-vignette"></div>
      ${pins.map((p) => {
        const att = getAttachment(p.key, slots[p.key]);
        const isMod = slots[p.key] !== p.defaultId;
        return `
          <button
            type="button"
            class="gs-pin ${isMod ? 'is-mod' : ''}"
            style="left:${p.x};top:${p.y}"
            data-focus-slot="${p.key}"
            title="${p.label}: ${att.name}"
          >
            <span class="gs-pin-dot"></span>
            <span class="gs-pin-tag">
              <span class="gs-pin-slot">${p.label}</span>
              <span class="gs-pin-name">${isMod ? att.name.split(' ').slice(0, 2).join(' ') : 'Stock'}</span>
            </span>
          </button>
        `;
      }).join('')}
      <div class="gs-stage-footer">
        <span>${weapon.name.toUpperCase()} // ${weapon.category.toUpperCase()}</span>
        <span>CLICK ANY PIN TO CUSTOMIZE</span>
      </div>
    </div>
  `;
}

function computeModifiedStats(weapon, slots) {
  const base = {
    damage: Number(weapon.damage),
    range_m: Number(weapon.range_m),
    control: Number(weapon.control),
    handling: Number(weapon.handling),
    stability: Number(weapon.stability),
    accuracy: Number(weapon.accuracy),
    capacity: Number(weapon.capacity),
    muzzle_velocity: Number(weapon.muzzle_velocity)
  };
  const mod = { ...base };
  let totalCost = Number(weapon.estimated_cost_alloy || 0);

  for (const s of SLOT_LABELS) {
    const att = getAttachment(s.key, slots[s.key]);
    totalCost += Number(att.cost || 0);
    const st = att.stats || {};
    for (const [k, v] of Object.entries(st)) {
      if (k === 'capacity_pct') {
        mod.capacity = Math.round(base.capacity * (1 + v));
      } else if (k === 'capacity_add') {
        mod.capacity = mod.capacity + v;
      } else if (k in mod) {
        mod[k] = mod[k] + v;
      }
    }
  }

  // Clamp 0–100 style ratings
  for (const k of ['control', 'handling', 'stability', 'accuracy']) {
    mod[k] = Math.max(5, Math.min(100, Math.round(mod[k])));
  }
  mod.range_m = Math.max(3, Math.round(mod.range_m));
  mod.muzzle_velocity = Math.max(150, Math.round(mod.muzzle_velocity));
  mod.damage = Math.max(1, Math.round(mod.damage));

  return { base, mod, totalCost };
}

function buildCustomCode(weapon, slots) {
  const shortSlots = Object.values(slots).map((v) => v.slice(0, 2).toUpperCase()).join('');
  const modeTag = (weapon.mode || 'OPS').slice(0, 3).toUpperCase();
  return `${weapon.name.replace(/\s+/g, '')}-${modeTag}-CUSTOM-${shortSlots}`;
}

function renderGunsmith() {
  const container = document.getElementById('gunsmith-root');
  if (!container) return;
  const weapon = getSelectedWeapon();
  if (!weapon) {
    container.innerHTML = `<div class="info-card">Loading weapons for Gunsmith...</div>`;
    return;
  }

  const { base, mod, totalCost } = computeModifiedStats(weapon, gunsmithState.slots);

  const statDefs = [
    { key: 'damage', label: 'Damage', max: weapon.damage > 115 ? 280 : 120, suffix: '' },
    { key: 'range_m', label: 'Effective Range', max: 140, suffix: 'm' },
    { key: 'control', label: 'Control (Recoil)', max: 100, suffix: '' },
    { key: 'handling', label: 'Handling (ADS/Speed)', max: 100, suffix: '' },
    { key: 'stability', label: 'Stability', max: 100, suffix: '' },
    { key: 'accuracy', label: 'Accuracy (Hip-Fire)', max: 100, suffix: '' },
    { key: 'capacity', label: 'Ammo Capacity', max: Math.max(150, mod.capacity), suffix: ' rd' },
    { key: 'muzzle_velocity', label: 'Muzzle Velocity', max: 1100, suffix: ' m/s' }
  ];

  const filteredWeapons = gunsmithState.selectedCategory === 'All'
    ? gunsmithState.weapons
    : gunsmithState.weapons.filter((w) => w.category === gunsmithState.selectedCategory);

  const groupedOptionsHtml = GUNSMITH_CATEGORY_ORDER
    .map((cat) => {
      const group = filteredWeapons
        .filter((w) => w.category === cat)
        .sort((a, b) => a.name.localeCompare(b.name));
      if (!group.length) return '';
      return { cat, group };
    })
    .filter(Boolean)
    .map((entry, idx) => {
      const sep = idx > 0 ? `<option disabled>──────────────────</option>` : '';
      const opts = entry.group
        .map((w) => `<option value="${w.slug}" ${w.slug === weapon.slug ? 'selected' : ''}>${w.name} (${w.tier})</option>`)
        .join('');
      return `${sep}<optgroup label="${entry.cat}">${opts}</optgroup>`;
    })
    .join('');

  container.innerHTML = `
    <div class="gunsmith-layout">
      <!-- LEFT: Preview + Customization Controls -->
      <div class="gunsmith-main">
        <div class="gs-top-bar">
          <div class="gs-cat-picker">
            <label for="gs-category-select" class="gs-label">WEAPON TYPE</label>
            <select id="gs-category-select" class="select-control">
              <option value="All" ${gunsmithState.selectedCategory === 'All' ? 'selected' : ''}>All Types</option>
              ${GUNSMITH_CATEGORY_ORDER.map((cat) => `<option value="${cat}" ${gunsmithState.selectedCategory === cat ? 'selected' : ''}>${cat}</option>`).join('')}
            </select>
          </div>
          <div class="gs-weapon-picker">
            <label for="gs-weapon-select" class="gs-label">SELECT WEAPON</label>
            <select id="gs-weapon-select" class="select-control">
              ${groupedOptionsHtml}
            </select>
          </div>
          <div class="gs-actions">
            <button class="btn btn-ghost" id="gs-preset-meta">Load Meta Preset</button>
            <button class="btn btn-ghost" id="gs-reset">Reset to Stock</button>
          </div>
        </div>

        <div class="gs-preview-card">
          <div class="gs-preview-head">
            <div>
              <div class="hero-eyebrow">${weapon.category.toUpperCase()} · ${weapon.ammo_caliber} · ${weapon.fire_rate_rpm} RPM</div>
              <h3 class="gs-weapon-title">${weapon.name}</h3>
            </div>
            <span class="tier-badge ${weapon.tier === 'S+' ? 'tier-Splus' : 'tier-' + weapon.tier}">${weapon.tier}</span>
          </div>
          ${renderWeaponStage(weapon, gunsmithState.slots)}
        </div>

        <div class="gs-slots-grid">
          ${SLOT_LABELS.map((s) => {
            const isCustomized = !['stock', 'none', 'iron', 'std'].includes(gunsmithState.slots[s.key]);
            return `
            <div class="gs-slot-card ${isCustomized ? 'is-customized' : ''}" id="gs-card-${s.key}">
              <label class="gs-label" for="gs-slot-${s.key}">${s.label}${isCustomized ? ' · MOD' : ''}</label>
              <select id="gs-slot-${s.key}" class="select-control gs-slot-select" data-slot="${s.key}">
                ${ATTACHMENTS[s.key].map((a) => `
                  <option value="${a.id}" ${gunsmithState.slots[s.key] === a.id ? 'selected' : ''}>
                    ${a.name}${a.cost > 0 && state.mode === 'operations' ? ` (+${a.cost.toLocaleString()} Alloy)` : ''}
                  </option>
                `).join('')}
              </select>
            </div>
          `;
          }).join('')}
        </div>
      </div>

      <!-- RIGHT: Live Stat Changes Panel -->
      <aside class="gs-stats-panel">
        <div class="gs-panel-head">
          <h3>Live Stat Changes</h3>
          <span class="mode-pill">${(state.mode || 'operations').toUpperCase()}</span>
        </div>
        <p class="gs-panel-sub">Comparing your custom build against stock <strong>${weapon.name}</strong>.</p>

        <div class="gs-stat-list">
          ${statDefs.map((sd) => {
            const b = base[sd.key];
            const m = mod[sd.key];
            const delta = m - b;
            const bPct = Math.min(100, Math.round((b / sd.max) * 100));
            const mPct = Math.min(100, Math.round((m / sd.max) * 100));
            const deltaHtml = delta > 0
              ? `<span class="delta-pos">+${delta}${sd.suffix}</span>`
              : delta < 0
                ? `<span class="delta-neg">${delta}${sd.suffix}</span>`
                : `<span class="delta-zero">±0</span>`;
            return `
              <div class="gs-stat-row">
                <div class="gs-stat-top">
                  <span>${sd.label}</span>
                  <div class="gs-stat-nums">
                    <span class="gs-base">${b}</span>
                    <span class="gs-arrow">→</span>
                    <strong>${m}${sd.suffix}</strong>
                    ${deltaHtml}
                  </div>
                </div>
                <div class="gs-bar-track">
                  <div class="gs-bar-base" style="width:${bPct}%"></div>
                  <div class="gs-bar-mod ${delta > 0 ? 'pos' : delta < 0 ? 'neg' : ''}" style="width:${mPct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="gs-cost-box">
          <div class="gs-label">${state.mode === 'operations' ? 'EST. TOTAL BUILD COST' : 'BUILD COST (WARFARE)'}</div>
          <div class="gs-cost-val">${state.mode === 'operations' ? `${totalCost.toLocaleString()} Alloy` : 'Free (Unlocked)'}</div>
        </div>
      </aside>
    </div>
  `;

  // Wire listeners
  document.getElementById('gs-category-select').addEventListener('change', (e) => {
    gunsmithState.selectedCategory = e.target.value;
    const matching = gunsmithState.selectedCategory === 'All'
      ? gunsmithState.weapons
      : gunsmithState.weapons.filter((w) => w.category === gunsmithState.selectedCategory);
    if (matching.length && !matching.some((w) => w.slug === gunsmithState.selectedSlug)) {
      matching.sort((a, b) => a.name.localeCompare(b.name));
      gunsmithState.selectedSlug = matching[0].slug;
    }
    renderGunsmith();
  });

  document.getElementById('gs-weapon-select').addEventListener('change', (e) => {
    gunsmithState.selectedSlug = e.target.value;
    renderGunsmith();
  });

  document.querySelectorAll('.gs-slot-select').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      gunsmithState.slots[e.target.dataset.slot] = e.target.value;
      renderGunsmith();
    });
  });

  document.querySelectorAll('.gs-pin').forEach((pin) => {
    pin.addEventListener('click', () => {
      const slot = pin.dataset.focusSlot;
      const card = document.getElementById(`gs-card-${slot}`);
      const sel = document.getElementById(`gs-slot-${slot}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('gs-pulse');
        setTimeout(() => card.classList.remove('gs-pulse'), 900);
      }
      if (sel) sel.focus({ preventScroll: true });
    });
  });

  document.getElementById('gs-reset').addEventListener('click', () => {
    gunsmithState.slots = {
      muzzle: 'stock', barrel: 'stock', foregrip: 'none',
      optic: 'iron', magazine: 'std', stock: 'std', laser: 'none'
    };
    renderGunsmith();
  });

  document.getElementById('gs-preset-meta').addEventListener('click', () => {
    gunsmithState.slots = {
      muzzle: state.mode === 'operations' ? 'adv_supp' : 'sandstorm',
      barrel: 'long',
      foregrip: 'bevel',
      optic: 'panoramic',
      magazine: 'ext',
      stock: 'pt3',
      laser: 'dbal'
    };
    renderGunsmith();
  });
}

function updateGunsmithWeapons(weapons, selectSlug) {
  gunsmithState.weapons = weapons;
  if (selectSlug) gunsmithState.selectedSlug = selectSlug;
  renderGunsmith();
}

function openInGunsmith(slug) {
  gunsmithState.selectedSlug = slug;
  document.querySelectorAll('.nav-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.tab === 'gunsmith');
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === 'tab-gunsmith');
  });
  document.getElementById('weapon-modal').classList.add('hidden');
  renderGunsmith();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.updateGunsmithWeapons = updateGunsmithWeapons;
window.openInGunsmith = openInGunsmith;
window.renderGunsmith = renderGunsmith;
window.getWeaponImage = getWeaponImage;
