const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Simple DB initialization
const db = new sqlite3.Database(path.join(__dirname, 'database.sqlite'));
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )`
  );
});

app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'replace-with-a-secure-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// Serve static files (the calculator and login UI)
app.use(express.static(path.join(__dirname)));

// Register
app.post('/api/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(password, salt);
  const stmt = db.prepare('INSERT INTO users (username, password) VALUES (?,?)');
  stmt.run(username, hash, function (err) {
    if (err) return res.status(400).json({ error: 'Username might already be taken' });
    req.session.userId = this.lastID;
    req.session.username = username;
    res.json({ ok: true, id: this.lastID, username });
  });
  stmt.finalize();
});

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  db.get('SELECT id, username, password FROM users WHERE username = ?', [username], (err, row) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = bcrypt.compareSync(password, row.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    req.session.userId = row.id;
    req.session.username = row.username;
    res.json({ ok: true, id: row.id, username: row.username });
  });
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// Who am I
app.get('/api/me', (req, res) => {
  if (!req.session || !req.session.userId) return res.json({ authenticated: false });
  res.json({ authenticated: true, id: req.session.userId, username: req.session.username });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
