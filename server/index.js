import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, 'courtline.db'));

db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT DEFAULT '',
    subject TEXT DEFAULT '',
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// GET /api/comments
app.get('/api/comments', (_req, res) => {
  try {
    const comments = db.prepare('SELECT * FROM comments ORDER BY created_at DESC').all();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// POST /api/comments
app.post('/api/comments', (req, res) => {
  const { name, message } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });
  if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });
  try {
    const stmt = db.prepare('INSERT INTO comments (name, message) VALUES (?, ?)');
    const result = stmt.run(name.trim(), message.trim());
    const comment = db.prepare('SELECT * FROM comments WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create comment' });
  }
});

// GET /api/feedback
app.get('/api/feedback', (_req, res) => {
  try {
    const feedback = db.prepare('SELECT * FROM feedback ORDER BY created_at DESC').all();
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// POST /api/feedback
app.post('/api/feedback', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });
  if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });
  try {
    const stmt = db.prepare('INSERT INTO feedback (name, email, subject, message) VALUES (?, ?, ?, ?)');
    const result = stmt.run(
      name.trim(),
      (email || '').trim(),
      (subject || '').trim(),
      message.trim()
    );
    const fb = db.prepare('SELECT * FROM feedback WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(fb);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create feedback' });
  }
});

app.listen(PORT, () => {
  console.log(`Courtline API running on http://localhost:${PORT}`);
});
