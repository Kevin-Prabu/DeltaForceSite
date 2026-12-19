// Generates database/seed.sql from data/weapons-data.js
const fs = require('fs');
const path = require('path');
const { weapons, operators, seasons, items } = require('../data/weapons-data');

function esc(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return String(val);
  return `'${String(val).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`;
}

const lines = [];
lines.push('-- ============================================================');
lines.push('-- Delta Force Support Database Seed Data (MySQL 8.0+)');
lines.push('-- Generated automatically from data/weapons-data.js');
lines.push('-- Sources: deltaforcedb.com/wiki, Official Delta Force Wiki,');
lines.push('--          deltaforcetools.gg, deltaforceapi.com metadata');
lines.push('-- ============================================================');
lines.push('');
lines.push('USE `weapons`;');
lines.push('SET NAMES utf8mb4;');
lines.push('SET FOREIGN_KEY_CHECKS = 0;');
lines.push('TRUNCATE TABLE `weapon_loadouts`;');
lines.push('TRUNCATE TABLE `weapon_stats`;');
lines.push('TRUNCATE TABLE `weapons`;');
lines.push('TRUNCATE TABLE `operators`;');
lines.push('TRUNCATE TABLE `seasons`;');
lines.push('TRUNCATE TABLE `items`;');
lines.push('SET FOREIGN_KEY_CHECKS = 1;');
lines.push('');

lines.push('-- 1. Insert normalized weapons (all 8 categories in one table)');
weapons.forEach((w, idx) => {
  const id = idx + 1;
  lines.push(
    `INSERT INTO \`weapons\` (\`id\`, \`slug\`, \`name\`, \`category\`, \`ammo_caliber\`, \`fire_mode\`, \`capacity\`, \`muzzle_velocity\`, \`season_added\`, \`short_description\`, \`is_featured\`) VALUES (` +
      `${id}, ${esc(w.slug)}, ${esc(w.name)}, ${esc(w.category)}, ${esc(w.ammo_caliber)}, ${esc(w.fire_mode)}, ${w.capacity}, ${w.muzzle_velocity}, ${esc(w.season_added)}, ${esc(w.short_description)}, ${w.is_featured ? 1 : 0}` +
    `);`
  );
});

lines.push('');
lines.push('-- 2. Insert dual-mode weapon_stats (operations & warfare)');
weapons.forEach((w, idx) => {
  const weaponId = idx + 1;
  for (const mode of ['operations', 'warfare']) {
    const s = w.stats[mode];
    lines.push(
      `INSERT INTO \`weapon_stats\` (\`weapon_id\`, \`mode\`, \`damage\`, \`damage_display\`, \`range_m\`, \`control\`, \`handling\`, \`stability\`, \`accuracy\`, \`fire_rate_rpm\`, \`capacity\`, \`fire_mode\`, \`muzzle_velocity\`, \`ammo_caliber\`, \`tier\`, \`recommended_role\`, \`pick_priority\`, \`why_take_first\`, \`estimated_cost_alloy\`) VALUES (` +
        `${weaponId}, ${esc(mode)}, ${s.damage}, ${esc(s.damage_display)}, ${s.range_m}, ${s.control}, ${s.handling}, ${s.stability}, ${s.accuracy}, ${s.fire_rate_rpm}, ${s.capacity}, ${esc(s.fire_mode)}, ${s.muzzle_velocity}, ${esc(s.ammo_caliber)}, ${esc(s.tier)}, ${esc(s.recommended_role)}, ${s.pick_priority}, ${esc(s.why_take_first)}, ${s.estimated_cost_alloy || 0}` +
      `);`
    );
  }
});

lines.push('');
lines.push('-- 3. Insert recommended Gunsmith loadouts & share codes');
weapons.forEach((w, idx) => {
  const weaponId = idx + 1;
  for (const mode of ['operations', 'warfare']) {
    const l = w.loadouts[mode];
    if (!l) continue;
    const jsonStr = JSON.stringify(l.attachments);
    lines.push(
      `INSERT INTO \`weapon_loadouts\` (\`weapon_id\`, \`mode\`, \`build_name\`, \`playstyle\`, \`budget_tier\`, \`share_code\`, \`attachments_json\`, \`notes\`) VALUES (` +
        `${weaponId}, ${esc(mode)}, ${esc(l.build_name)}, ${esc(l.playstyle)}, ${esc(l.budget_tier)}, ${esc(l.share_code)}, ${esc(jsonStr)}, ${esc(l.notes)}` +
      `);`
    );
  }
});

lines.push('');
lines.push('-- 4. Insert operators (deltaforceapi.com supplementary data)');
operators.forEach((o) => {
  lines.push(
    `INSERT INTO \`operators\` (\`slug\`, \`name\`, \`real_name\`, \`class\`, \`division\`, \`season_added\`, \`tactical_gear\`, \`best_categories\`) VALUES (` +
      `${esc(o.slug)}, ${esc(o.name)}, ${esc(o.real_name)}, ${esc(o.class)}, ${esc(o.division)}, ${esc(o.season_added)}, ${esc(o.tactical_gear)}, ${esc(o.best_categories)}` +
    `);`
  );
});

lines.push('');
lines.push('-- 5. Insert seasons');
seasons.forEach((s) => {
  lines.push(
    `INSERT INTO \`seasons\` (\`code\`, \`name\`, \`release_year\`, \`highlight_weapons\`, \`summary\`) VALUES (` +
      `${esc(s.code)}, ${esc(s.name)}, ${esc(s.release_year)}, ${esc(s.highlight_weapons)}, ${esc(s.summary)}` +
    `);`
  );
});

lines.push('');
lines.push('-- 6. Insert Operations items & meta ammo');
items.forEach((it) => {
  lines.push(
    `INSERT INTO \`items\` (\`name\`, \`item_type\`, \`quality\`, \`avg_price_alloy\`, \`description\`) VALUES (` +
      `${esc(it.name)}, ${esc(it.item_type)}, ${it.quality}, ${it.avg_price_alloy}, ${esc(it.description)}` +
    `);`
  );
});

lines.push('');
const outPath = path.join(__dirname, '..', 'database', 'seed.sql');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`Generated ${outPath} with ${weapons.length} weapons, ${operators.length} operators, ${seasons.length} seasons, and ${items.length} items.`);
