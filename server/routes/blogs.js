const express = require('express');
const { db } = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all technical blogs
router.get('/', (req, res) => {
  const blogs = db.prepare('SELECT * FROM blogs ORDER BY id DESC').all();
  res.json(blogs);
});

// Get single blog by slug or id
router.get('/:slugOrId', (req, res) => {
  const { slugOrId } = req.params;
  const blog = db.prepare('SELECT * FROM blogs WHERE slug = ? OR id = ?').get(slugOrId, slugOrId);
  if (!blog) return res.status(404).json({ error: 'Blog post not found' });
  res.json(blog);
});

// Admin: Create blog post
router.post('/', authenticate, requireAdmin, (req, res) => {
  try {
    const { title, excerpt, content, cover_image, category = 'Hardware Engineering', author = 'ny Lab', read_time = '5 min read', meta_keywords = 'gaming hardware, ny' } = req.body;
    if (!title || !excerpt || !content || !cover_image) {
      return res.status(400).json({ error: 'Title, excerpt, content, and cover image are required' });
    }
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
    const published_at = new Date().toISOString().split('T')[0];

    const result = db.prepare(`
      INSERT INTO blogs (title, slug, excerpt, content, cover_image, category, author, read_time, meta_keywords, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, slug, excerpt, content, cover_image, category, author, read_time, meta_keywords, published_at);

    const created = db.prepare('SELECT * FROM blogs WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create blog post' });
  }
});

module.exports = router;
