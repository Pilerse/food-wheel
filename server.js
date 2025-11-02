const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = new sqlite3.Database(path.join(__dirname, 'restaurants.db'));

// API: 获取餐厅列表
app.get('/api/restaurants', (req, res) => {
  const { dine, delivery } = req.query;
  let sql = 'SELECT * FROM restaurants WHERE 1=1';
  if (dine === 'true') sql += ' AND dine_in = 1';
  if (delivery === 'true') sql += ' AND delivery = 1';
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
