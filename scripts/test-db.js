// Quick script to verify MySQL connection and row counts in the `weapons` database
require('dotenv').config();
const mysql = require('mysql2/promise');

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'weapons'
  });
  for (const table of ['weapons', 'weapon_stats', 'weapon_loadouts', 'operators', 'seasons', 'items']) {
    const [[row]] = await conn.query(`SELECT COUNT(*) AS cnt FROM \`${table}\``);
    console.log(`${table}: ${row.cnt} rows`);
  }
  await conn.end();
}

main().catch((err) => {
  console.error('MySQL test failed:', err.message);
  process.exit(1);
});
