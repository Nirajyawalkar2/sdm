const express = require('express');
const { db } = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') + '-' + Math.random().toString(36).slice(2, 6);
}

// Get all products with optional filters
router.get('/', (req, res) => {
  const { category, search, featured, sort } = req.query;
  let query = `
    SELECT p.*, c.name as category_name, c.slug as category_slug
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (category && category !== 'all') {
    query += ' AND (c.slug = ? OR c.id = ?)';
    params.push(category, category);
  }
  if (search) {
    query += ' AND (p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ?)';
    const term = `%${search}%`;
    params.push(term, term, term);
  }
  if (featured === 'true' || featured === '1') {
    query += ' AND p.featured = 1';
  }

  if (sort === 'price_asc') query += ' ORDER BY p.price ASC';
  else if (sort === 'price_desc') query += ' ORDER BY p.price DESC';
  else if (sort === 'rating') query += ' ORDER BY p.rating DESC';
  else query += ' ORDER BY p.featured DESC, p.id DESC';

  const products = db.prepare(query).all(...params).map(p => ({
    ...p,
    specs: JSON.parse(p.specs || '{}')
  }));

  res.json(products);
});

// Get single product by id or slug
router.get('/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;
  const product = db.prepare(`
    SELECT p.*, c.name as category_name, c.slug as category_slug
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.id = ? OR p.slug = ?
  `).get(idOrSlug, idOrSlug);

  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ ...product, specs: JSON.parse(product.specs || '{}') });
});

// Admin: Create product
router.post('/', authenticate, requireAdmin, (req, res) => {
  try {
    const {
      name,
      category_id,
      price,
      original_price,
      stock = 25,
      description,
      specs = {},
      image_url,
      badge = 'NEW',
      featured = 0
    } = req.body;

    if (!name || price === undefined || !description || !image_url) {
      return res.status(400).json({ error: 'Name, price, description, and image URL are required' });
    }

    const slug = slugify(name);
    const specsJson = typeof specs === 'string' ? specs : JSON.stringify(specs);

    const result = db.prepare(`
      INSERT INTO products (name, slug, category_id, price, original_price, stock, description, specs, image_url, badge, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name.trim(),
      slug,
      category_id || null,
      Number(price),
      original_price ? Number(original_price) : null,
      Number(stock),
      description.trim(),
      specsJson,
      image_url.trim(),
      badge || null,
      featured ? 1 : 0
    );

    const created = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ ...created, specs: JSON.parse(created.specs || '{}') });
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Admin: Delete product
router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Product not found' });
  res.json({ success: true });
});

module.exports = router;
