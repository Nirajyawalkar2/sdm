const express = require('express');
const { db } = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get active discounts (public) or all discounts (admin)
router.get('/', (req, res) => {
  const discounts = db.prepare('SELECT * FROM discounts ORDER BY id DESC').all();
  res.json(discounts);
});

// Validate a discount code against a subtotal
router.post('/validate', (req, res) => {
  const { code, subtotal = 0 } = req.body;
  if (!code) return res.status(400).json({ error: 'Discount code is required' });

  const discount = db.prepare('SELECT * FROM discounts WHERE UPPER(code) = UPPER(?) AND active = 1').get(code.trim());
  if (!discount) {
    return res.status(404).json({ error: 'Invalid or inactive discount code' });
  }

  if (discount.expires_at && new Date(discount.expires_at) < new Date()) {
    return res.status(400).json({ error: 'This discount code has expired' });
  }

  if (Number(subtotal) < discount.min_order) {
    return res.status(400).json({ error: `Minimum order of ₹${Number(discount.min_order).toLocaleString('en-IN')} required for this code` });
  }

  let discountAmount = 0;
  if (discount.discount_type === 'percent') {
    discountAmount = (Number(subtotal) * discount.value) / 100;
  } else {
    discountAmount = Math.min(Number(subtotal), discount.value);
  }

  res.json({
    valid: true,
    discount,
    discount_amount: Number(discountAmount.toFixed(2))
  });
});

// Admin: Create discount
router.post('/', authenticate, requireAdmin, (req, res) => {
  try {
    const { code, description = '', discount_type = 'percent', value, min_order = 0, expires_at = '2027-12-31' } = req.body;
    if (!code || value === undefined) {
      return res.status(400).json({ error: 'Code and discount value are required' });
    }
    const cleanCode = code.trim().toUpperCase();
    const existing = db.prepare('SELECT id FROM discounts WHERE code = ?').get(cleanCode);
    if (existing) return res.status(409).json({ error: 'Discount code already exists' });

    const result = db.prepare(`
      INSERT INTO discounts (code, description, discount_type, value, min_order, active, expires_at)
      VALUES (?, ?, ?, ?, ?, 1, ?)
    `).run(cleanCode, description.trim(), discount_type, Number(value), Number(min_order), expires_at);

    const created = db.prepare('SELECT * FROM discounts WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create discount' });
  }
});

// Admin: Toggle active state
router.patch('/:id/toggle', authenticate, requireAdmin, (req, res) => {
  const disc = db.prepare('SELECT * FROM discounts WHERE id = ?').get(req.params.id);
  if (!disc) return res.status(404).json({ error: 'Discount not found' });
  const nextActive = disc.active ? 0 : 1;
  db.prepare('UPDATE discounts SET active = ? WHERE id = ?').run(nextActive, req.params.id);
  res.json({ ...disc, active: nextActive });
});

// Admin: Delete discount
router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const info = db.prepare('DELETE FROM discounts WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Discount not found' });
  res.json({ success: true });
});

module.exports = router;
