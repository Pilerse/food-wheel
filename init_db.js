const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./restaurants.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS restaurants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    cuisine TEXT,
    dine_in BOOLEAN,
    delivery BOOLEAN
  )`);

  db.run(`DELETE FROM restaurants`);
  const stmt = db.prepare("INSERT INTO restaurants (name, cuisine, dine_in, delivery) VALUES (?, ?, ?, ?)");
  const data = [
    ["海底捞火锅", "火锅", true, true],
    ["局气", "北京菜", true, false],
    ["喜茶", "饮品", false, true],
    ["汉堡王", "快餐", true, true]
  ];
  for (const r of data) stmt.run(r);
  stmt.finalize();
});

db.close();
