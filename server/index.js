const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const {
  initDb,
  getDbMode,
  listWeapons,
  getWeaponBySlug,
  getTopPicks,
  getOperators,
  getSeasons,
  getItems
} = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', async (_req, res) => {
  try {
    const ops = await listWeapons({ mode: 'operations' });
    res.json({
      status: 'ok',
      database: getDbMode(),
      weapon_count: ops.length,
      sources: ['deltaforcedb.com/wiki', 'Official Delta Force Wiki', 'deltaforceapi.com']
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.get('/api/weapons', async (req, res) => {
  try {
    const data = await listWeapons({
      mode: req.query.mode,
      category: req.query.category,
      tier: req.query.tier,
      search: req.query.search,
      sort: req.query.sort,
      order: req.query.order
    });
    res.json({ mode: req.query.mode === 'warfare' ? 'warfare' : 'operations', count: data.length, weapons: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/weapons/:slug', async (req, res) => {
  try {
    const weapon = await getWeaponBySlug(req.params.slug);
    if (!weapon) return res.status(404).json({ error: 'Weapon not found' });
    res.json(weapon);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/top-picks', async (req, res) => {
  try {
    const picks = await getTopPicks(req.query.mode);
    res.json({ mode: req.query.mode === 'warfare' ? 'warfare' : 'operations', picks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/operators', async (_req, res) => {
  try {
    res.json({ operators: await getOperators() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/seasons', async (_req, res) => {
  try {
    res.json({ seasons: await getSeasons() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/items', async (_req, res) => {
  try {
    res.json({ items: await getItems() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SPA fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Delta Force Support Website running at http://localhost:${PORT}`);
  });
});
