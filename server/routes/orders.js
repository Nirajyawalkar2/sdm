const express = require('express');
const { db } = require('../db');
const { authenticate, optionalAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Place order (User or Admin)
router.post('/', optionalAuth, (req, res) => {
  try {
    const {
      items,
      customer_name,
      customer_email,
      customer_contact,
      shipping_address,
      discount_code,
      payment_method = 'Global Card / Pay'
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }
    if (!customer_name || !customer_email || !customer_contact || !shipping_address) {
      return res.status(400).json({ error: 'Customer name, email, contact, and shipping address are required' });
    }

    const cleanContact = String(customer_contact).replace(/\D/g, '');
    if (cleanContact.length === 0 || cleanContact.length > 10) {
      return res.status(400).json({ error: 'Contact number must be at most 10 digits' });
    }

    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = db.prepare('SELECT id, name, price, stock FROM products WHERE id = ?').get(item.product_id);
      if (!product) {
        return res.status(404).json({ error: `Product ID ${item.product_id} not found` });
      }
      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      subtotal += product.price * qty;
      verifiedItems.push({ product_id: product.id, product_name: product.name, quantity: qty, price: product.price });
    }

    let discountAmount = 0;
    let appliedCode = null;
    if (discount_code) {
      const disc = db.prepare('SELECT * FROM discounts WHERE UPPER(code) = UPPER(?) AND active = 1').get(discount_code.trim());
      if (disc && subtotal >= disc.min_order) {
        appliedCode = disc.code;
        discountAmount = disc.discount_type === 'percent'
          ? (subtotal * disc.value) / 100
          : Math.min(subtotal, disc.value);
      }
    }

    const total = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));

    const createOrderTx = db.transaction(() => {
      const orderRes = db.prepare(`
        INSERT INTO orders (user_id, customer_name, customer_email, customer_contact, shipping_address, subtotal, discount_code, discount_amount, total, status, payment_method)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)
      `).run(
        req.user ? req.user.id : null,
        customer_name.trim(),
        customer_email.trim(),
        cleanContact,
        shipping_address.trim(),
        Number(subtotal.toFixed(2)),
        appliedCode,
        Number(discountAmount.toFixed(2)),
        total,
        payment_method
      );

      const orderId = orderRes.lastInsertRowid;
      const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)');
      const decrementStock = db.prepare('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?');

      for (const vi of verifiedItems) {
        insertItem.run(orderId, vi.product_id, vi.product_name, vi.quantity, vi.price);
        decrementStock.run(vi.quantity, vi.product_id);
      }

      return orderId;
    });

    const orderId = createOrderTx();
    const createdOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    const orderItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

    res.status(201).json({ ...createdOrder, items: orderItems });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// Get logged-in user's orders
router.get('/my', authenticate, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? OR customer_email = ? ORDER BY id DESC')
    .all(req.user.id, req.user.email);

  const enriched = orders.map(o => ({
    ...o,
    items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id)
  }));
  res.json(enriched);
});

// Admin: View all orders
router.get('/', authenticate, requireAdmin, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  const enriched = orders.map(o => ({
    ...o,
    items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id)
  }));
  res.json(enriched);
});

// Admin: Update order status
router.patch('/:id/status', authenticate, requireAdmin, (req, res) => {
  const { status } = req.body;
  const allowed = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const info = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Order not found' });
  res.json({ success: true, status });
});

module.exports = router;
