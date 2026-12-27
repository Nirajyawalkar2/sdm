require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { initDb, db } = require('./db');

const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/categories');
const productRoutes = require('./routes/products');
const discountRoutes = require('./routes/discounts');
const orderRoutes = require('./routes/orders');
const blogRoutes = require('./routes/blogs');

initDb();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Health check for Render
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'ny', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/discounts', discountRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/blogs', blogRoutes);

// Dynamic SEO: robots.txt & sitemap.xml for Google Search and Bing
app.get('/robots.txt', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const products = db.prepare('SELECT slug, created_at FROM products').all();
  const blogs = db.prepare('SELECT slug, published_at FROM blogs').all();

  const staticUrls = [
    { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${baseUrl}/shop`, priority: '0.9', changefreq: 'daily' },
    { loc: `${baseUrl}/blogs`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/auth`, priority: '0.5', changefreq: 'monthly' }
  ];

  const productUrls = products.map(p => ({
    loc: `${baseUrl}/product/${p.slug}`,
    priority: '0.8',
    changefreq: 'weekly'
  }));

  const blogUrls = blogs.map(b => ({
    loc: `${baseUrl}/blogs/${b.slug}`,
    priority: '0.85',
    changefreq: 'weekly'
  }));

  const allUrls = [...staticUrls, ...productUrls, ...blogUrls];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.type('application/xml');
  res.send(xml);
});

// Serve built React frontend in production (or whenever client/dist exists)
const distPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ny Gaming E-Commerce Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
