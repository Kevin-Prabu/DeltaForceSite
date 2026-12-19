// Database connection helper supporting MySQL 8.0+ (with graceful fallback to local dataset)
require('dotenv').config();
const mysql = require('mysql2/promise');
const localData = require('../data/weapons-data');

const DB_CONFIG = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'weapons',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 1500
};

let pool = null;
let mode = 'fallback'; // 'mysql' | 'fallback'

async function initDb() {
  try {
    pool = mysql.createPool(DB_CONFIG);
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    mode = 'mysql';
    console.log(`[DB] Connected to MySQL database "${DB_CONFIG.database}" at ${DB_CONFIG.host}:${DB_CONFIG.port}`);
  } catch (err) {
    pool = null;
    mode = 'fallback';
    console.log(`[DB] MySQL not reachable (${err.code || err.message}). Serving live dataset from data/weapons-data.js.`);
    console.log(`[DB] To enable MySQL, import database/schema.sql & database/seed.sql and configure .env`);
  }
  return mode;
}

function getDbMode() {
  return mode;
}

const VALID_MODES = new Set(['operations', 'warfare']);
const VALID_SORTS = {
  priority: 'pick_priority',
  damage: 'damage',
  range_m: 'range_m',
  control: 'control',
  handling: 'handling',
  stability: 'stability',
  accuracy: 'accuracy',
  fire_rate_rpm: 'fire_rate_rpm',
  muzzle_velocity: 'muzzle_velocity',
  capacity: 'capacity',
  estimated_cost_alloy: 'estimated_cost_alloy'
};

const TIER_RANK = { 'S+': 1, 'S': 2, 'A': 3, 'B': 4, 'C': 5 };

function normalizeMode(m) {
  const val = String(m || 'operations').toLowerCase();
  return VALID_MODES.has(val) ? val : 'operations';
}

function parseAttachments(raw) {
  if (!raw) return {};
  if (typeof raw === 'object') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function listWeapons({ mode: reqMode, category, tier, search, sort = 'priority', order }) {
  const activeMode = normalizeMode(reqMode);
  const sortCol = VALID_SORTS[sort] || 'pick_priority';
  const defaultOrder = sortCol === 'pick_priority' ? 'ASC' : 'DESC';
  const sortDir = order && ['asc', 'desc'].includes(order.toLowerCase()) ? order.toUpperCase() : defaultOrder;

  if (mode === 'mysql' && pool) {
    const conditions = ['s.mode = ?'];
    const params = [activeMode];
    if (category && category !== 'All') {
      conditions.push('w.category = ?');
      params.push(category);
    }
    if (tier && tier !== 'All') {
      conditions.push('s.tier = ?');
      params.push(tier);
    }
    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      conditions.push('(w.name LIKE ? OR w.category LIKE ? OR s.ammo_caliber LIKE ? OR s.recommended_role LIKE ? OR w.season_added LIKE ?)');
      params.push(q, q, q, q, q);
    }
    const orderExpr = sortCol === 'tier' ? `FIELD(s.tier,'S+','S','A','B','C') ${sortDir}` : `s.${sortCol} ${sortDir}`;
    const sql = `
      SELECT
        w.id, w.slug, w.name, w.category, w.season_added, w.short_description, w.is_featured,
        s.mode, s.damage, s.damage_display, s.range_m, s.control, s.handling, s.stability, s.accuracy,
        s.fire_rate_rpm, s.capacity, s.fire_mode, s.muzzle_velocity, s.ammo_caliber,
        s.tier, s.recommended_role, s.pick_priority, s.why_take_first, s.estimated_cost_alloy,
        l.build_name, l.playstyle, l.budget_tier, l.share_code, l.attachments_json, l.notes AS loadout_notes
      FROM weapons w
      INNER JOIN weapon_stats s ON s.weapon_id = w.id
      LEFT JOIN weapon_loadouts l ON l.weapon_id = w.id AND l.mode = s.mode
      WHERE ${conditions.join(' AND ')}
      ORDER BY ${orderExpr}, FIELD(s.tier,'S+','S','A','B','C') ASC, w.name ASC
    `;
    const [rows] = await pool.query(sql, params);
    return rows.map((r) => ({
      ...r,
      damage: Number(r.damage),
      attachments: parseAttachments(r.attachments_json)
    }));
  }

  // Fallback in-memory query
  let list = localData.weapons.map((w, idx) => {
    const s = w.stats[activeMode];
    const l = w.loadouts[activeMode] || {};
    return {
      id: idx + 1,
      slug: w.slug,
      name: w.name,
      category: w.category,
      season_added: w.season_added,
      short_description: w.short_description,
      is_featured: w.is_featured,
      mode: activeMode,
      ...s,
      build_name: l.build_name || '',
      playstyle: l.playstyle || '',
      budget_tier: l.budget_tier || '',
      share_code: l.share_code || '',
      attachments: l.attachments || {},
      loadout_notes: l.notes || ''
    };
  });

  if (category && category !== 'All') {
    list = list.filter((w) => w.category === category);
  }
  if (tier && tier !== 'All') {
    list = list.filter((w) => w.tier === tier);
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter((w) =>
      w.name.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.ammo_caliber.toLowerCase().includes(q) ||
      w.recommended_role.toLowerCase().includes(q) ||
      w.season_added.toLowerCase().includes(q)
    );
  }

  const mul = sortDir === 'ASC' ? 1 : -1;
  list.sort((a, b) => {
    const diff = (Number(a[sortCol]) - Number(b[sortCol])) * mul;
    if (diff !== 0) return diff;
    const tDiff = (TIER_RANK[a.tier] || 9) - (TIER_RANK[b.tier] || 9);
    if (tDiff !== 0) return tDiff;
    return a.name.localeCompare(b.name);
  });

  return list;
}

async function getWeaponBySlug(slug) {
  if (mode === 'mysql' && pool) {
    const [wRows] = await pool.query('SELECT * FROM weapons WHERE slug = ? LIMIT 1', [slug]);
    if (!wRows.length) return null;
    const w = wRows[0];
    const [sRows] = await pool.query('SELECT * FROM weapon_stats WHERE weapon_id = ?', [w.id]);
    const [lRows] = await pool.query('SELECT * FROM weapon_loadouts WHERE weapon_id = ?', [w.id]);
    const stats = {};
    for (const s of sRows) stats[s.mode] = { ...s, damage: Number(s.damage) };
    const loadouts = {};
    for (const l of lRows) loadouts[l.mode] = { ...l, attachments: parseAttachments(l.attachments_json) };
    return { ...w, stats, loadouts };
  }

  const idx = localData.weapons.findIndex((w) => w.slug === slug);
  if (idx === -1) return null;
  return { id: idx + 1, ...localData.weapons[idx] };
}

async function getTopPicks(reqMode) {
  const activeMode = normalizeMode(reqMode);
  const all = await listWeapons({ mode: activeMode, sort: 'priority', order: 'asc' });
  return all.slice(0, 6);
}

async function getOperators() {
  if (mode === 'mysql' && pool) {
    const [rows] = await pool.query('SELECT * FROM operators ORDER BY class, name');
    return rows;
  }
  return localData.operators;
}

async function getSeasons() {
  if (mode === 'mysql' && pool) {
    const [rows] = await pool.query('SELECT * FROM seasons ORDER BY id ASC');
    return rows;
  }
  return localData.seasons;
}

async function getItems() {
  if (mode === 'mysql' && pool) {
    const [rows] = await pool.query('SELECT * FROM items ORDER BY quality DESC, avg_price_alloy DESC');
    return rows;
  }
  return localData.items;
}

module.exports = {
  initDb,
  getDbMode,
  listWeapons,
  getWeaponBySlug,
  getTopPicks,
  getOperators,
  getSeasons,
  getItems
};
