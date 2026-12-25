const express = require('express');
const jwt = require('jsonwebtoken');
const { db, sha1Hash } = require('../db');
const { JWT_SECRET, authenticate } = require('../middleware/auth');

const router = express.Router();

// Register User (Name, Email, Contact No max 10 digits, Address, Password SHA1)
router.post('/register', (req, res) => {
  try {
    const { name, email, contact_no, address, password } = req.body;

    if (!name || !email || !contact_no || !address || !password) {
      return res.status(400).json({ error: 'All fields (name, email, contact_no, address, password) are required' });
    }

    const cleanContact = String(contact_no).replace(/\D/g, '');
    if (cleanContact.length === 0 || cleanContact.length > 10) {
      return res.status(400).json({ error: 'Contact number must be numeric and at most 10 digits' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase().trim());
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const hashedPassword = sha1Hash(password);
    const result = db.prepare(`
      INSERT INTO users (name, email, contact_no, address, password, role)
      VALUES (?, ?, ?, ?, ?, 'user')
    `).run(name.trim(), email.toLowerCase().trim(), cleanContact, address.trim(), hashedPassword);

    const user = db.prepare('SELECT id, name, email, contact_no, address, role, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ user, token });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login (User or Admin) with SHA1 verification
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const hashedPassword = sha1Hash(password);
    const user = db.prepare('SELECT id, name, email, contact_no, address, role, password FROM users WHERE email = ?')
      .get(email.toLowerCase().trim());

    if (!user || user.password !== hashedPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const { password: _, ...safeUser } = user;
    const token = jwt.sign({ id: safeUser.id, email: safeUser.email, role: safeUser.role, name: safeUser.name }, JWT_SECRET, { expiresIn: '7d' });

    res.json({ user: safeUser, token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user profile
router.get('/me', authenticate, (req, res) => {
  const user = db.prepare('SELECT id, name, email, contact_no, address, role, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

module.exports = router;
