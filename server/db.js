const Database = require('better-sqlite3');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

const defaultDbPath = process.env.VERCEL
  ? path.join('/tmp', 'ny_gaming.db')
  : path.join(__dirname, '..', 'data', 'ny_gaming.db');
const dbPath = process.env.DB_PATH || defaultDbPath;
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function sha1Hash(text) {
  return crypto.createHash('sha1').update(String(text)).digest('hex');
}

function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      contact_no TEXT NOT NULL,
      address TEXT NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      icon TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      price REAL NOT NULL,
      original_price REAL,
      stock INTEGER NOT NULL DEFAULT 25,
      description TEXT NOT NULL,
      specs TEXT DEFAULT '{}',
      image_url TEXT NOT NULL,
      badge TEXT,
      rating REAL DEFAULT 4.8,
      reviews_count INTEGER DEFAULT 120,
      featured INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS discounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      description TEXT,
      discount_type TEXT NOT NULL DEFAULT 'percent',
      value REAL NOT NULL,
      min_order REAL DEFAULT 0,
      active INTEGER DEFAULT 1,
      expires_at TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_contact TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      subtotal REAL NOT NULL,
      discount_code TEXT,
      discount_amount REAL DEFAULT 0,
      total REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      payment_method TEXT DEFAULT 'Global Card / Pay',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      product_name TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image TEXT NOT NULL,
      category TEXT NOT NULL,
      author TEXT NOT NULL,
      read_time TEXT NOT NULL,
      meta_keywords TEXT NOT NULL,
      published_at TEXT NOT NULL
    );
  `);

  seedAdminAndData();
}

function seedAdminAndData() {
  // 1. Seed default Admin: admn@gmail.com / Admin@123 (SHA1)
  const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admn@gmail.com');
  if (!adminExists) {
    db.prepare(`
      INSERT INTO users (name, email, contact_no, address, password, role)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'NY Store Admin',
      'admn@gmail.com',
      '9999999999',
      'NY Global Esports HQ, Tech District',
      sha1Hash('Admin@123'),
      'admin'
    );
  }

  // 2. Seed Categories
  const catCount = db.prepare('SELECT COUNT(*) as count FROM categories').get().count;
  if (catCount === 0) {
    const insertCat = db.prepare('INSERT INTO categories (name, slug, description, icon) VALUES (?, ?, ?, ?)');
    const categories = [
      ['Pro Gaming Mice', 'gaming-mice', 'Ultra-lightweight 8KHz wireless & optical esports mice', 'Mouse'],
      ['Hall-Effect Keyboards', 'mechanical-keyboards', 'Rapid-trigger magnetic & hot-swappable mechanical keyboards', 'Keyboard'],
      ['Esports Headsets', 'headsets-audio', 'Spatial 7.1 planar magnetic & low-latency wireless audio', 'Headphones'],
      ['Pro Controllers', 'controllers', 'Hall-effect joysticks, back paddles & arcade fightsticks', 'Gamepad2'],
      ['OLED Monitors', 'gaming-monitors', '240Hz-480Hz QD-OLED & Fast IPS competitive displays', 'Monitor'],
      ['Streaming & Capture', 'streaming-gear', 'XLR broadcast mics, 4K60 HDR capture & studio lighting', 'Mic'],
      ['Sim Racing & VR', 'sim-racing-vr', 'Direct-drive wheelbases, load-cell pedals & VR optics', 'Cpu'],
      ['Desk & Ergonomics', 'gaming-chairs-desks', 'Carbon-weave speed pads, monitor arms & lumbar chairs', 'Armchair']
    ];
    const tx = db.transaction(() => {
      for (const c of categories) insertCat.run(...c);
    });
    tx();
  }

  // 3. Seed Products
  const prodCount = db.prepare('SELECT COUNT(*) as count FROM products').get().count;
  if (prodCount === 0) {
    const cats = db.prepare('SELECT id, slug FROM categories').all();
    const catMap = Object.fromEntries(cats.map(c => [c.slug, c.id]));

    const insertProd = db.prepare(`
      INSERT INTO products (name, slug, category_id, price, original_price, stock, description, specs, image_url, badge, rating, reviews_count, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const products = [
      [
        'ny Viper-X 8K Carbon',
        'ny-viper-x-8k-carbon',
        catMap['gaming-mice'],
        12499,
        14999,
        42,
        '39g forged carbon-composite wireless esports mouse with native 8000Hz polling rate and PAW3950 Pro optical sensor.',
        JSON.stringify({ Sensor: 'PAW3950 Pro (30,000 DPI)', Polling: '8000Hz Wireless', Weight: '39g', Switches: 'Optical Gen-3', Battery: '90 Hours' }),
        'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
        '8K POLLING',
        4.9,
        342,
        1
      ],
      [
        'ny Apex-65 Hall Effect HE',
        'ny-apex-65-hall-effect',
        catMap['mechanical-keyboards'],
        15999,
        18499,
        28,
        '65% CNC aluminum magnetic Hall-Effect keyboard featuring 0.1mm Rapid Trigger actuation and 8KHz USB-C scan rate.',
        JSON.stringify({ Switches: 'ny Magnetic Linear HE', Actuation: '0.1mm - 4.0mm Adjustable', Polling: '8000Hz Scan', Case: '6063 CNC Aluminum', Keycaps: 'PBT Double-Shot' }),
        'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80',
        'RAPID TRIGGER',
        4.9,
        518,
        1
      ],
      [
        'ny Acoustic Planar Pro',
        'ny-acoustic-planar-pro',
        catMap['headsets-audio'],
        18999,
        22499,
        19,
        'Dual-wireless 2.4GHz + Bluetooth 5.3 planar magnetic gaming headset engineered for pinpoint FPS footstep imaging.',
        JSON.stringify({ Drivers: '50mm Planar Magnetic', Latency: '< 12ms 2.4GHz', Mic: 'Detachable Super-Wideband', Battery: '65 Hours', Weight: '310g' }),
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
        'PLANAR AUDIO',
        4.8,
        214,
        1
      ],
      [
        'ny DualSense Edge-Pro Pad',
        'ny-dualsense-edge-pro-pad',
        catMap['controllers'],
        13499,
        15499,
        35,
        'Zero-drift Hall-Effect thumbsticks, 4 remappable metal rear paddles, and instant mouse-click hair triggers.',
        JSON.stringify({ Sticks: 'Hall-Effect Zero-Drift', Triggers: 'Mechanical Hair-Trigger', Paddles: '4 Rear Metal', Polling: '1000Hz Wired/Wireless', Compatibility: 'PC / PS5 / Mobile' }),
        'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=80',
        'ZERO DRIFT',
        4.7,
        189,
        1
      ],
      [
        'ny Vision 27" 360Hz QD-OLED',
        'ny-vision-27-360hz-oled',
        catMap['gaming-monitors'],
        67999,
        74999,
        11,
        '27-inch 1440p QD-OLED esports monitor with 0.03ms GtG response time, 360Hz refresh rate, and custom graphene heatsink.',
        JSON.stringify({ Panel: '27" QHD QD-OLED', Refresh: '360Hz', Response: '0.03ms GtG', Color: '99.3% DCI-P3', Ports: 'DP 1.4 + HDMI 2.1' }),
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
        '360HZ OLED',
        5.0,
        96,
        1
      ],
      [
        'ny CastStudio XLR Dynamic Mic',
        'ny-caststudio-xlr-mic',
        catMap['streaming-gear'],
        10999,
        12999,
        50,
        'Broadcast-grade USB-C & XLR dynamic microphone with built-in DSP noise gate and zero-latency monitoring.',
        JSON.stringify({ Capsule: 'Dynamic Cardioid', Outputs: 'XLR + USB-C (24-bit/96kHz)', DSP: 'Hardware EQ & Gate', Mount: 'Integrated Shock Mount' }),
        'https://images.unsplash.com/photo-1590602847861-f357a933bbc5?auto=format&fit=crop&w=900&q=80',
        'STUDIO',
        4.8,
        164,
        0
      ],
      [
        'ny Torque-12 Direct Drive Base',
        'ny-torque-12-direct-drive',
        catMap['sim-racing-vr'],
        46999,
        52999,
        9,
        '12Nm peak torque servo direct-drive sim racing wheelbase with 21-bit magnetic encoder for ultra-crisp force feedback.',
        JSON.stringify({ Torque: '12Nm Continuous', Encoder: '21-Bit Magnetic', Cooling: 'Passive CNC Fin', QuickRelease: 'D1 Spec Aluminum' }),
        'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80',
        '12NM DD',
        4.9,
        74,
        0
      ],
      [
        'ny Glide Glass Speed Pad XL',
        'ny-glide-glass-speed-pad',
        catMap['gaming-chairs-desks'],
        6499,
        7999,
        60,
        'Micro-etched aluminosilicate tempered glass mousepad delivering near-zero static friction and lifetime durability.',
        JSON.stringify({ Surface: 'Micro-Etched Aluminosilicate Glass', Dimensions: '490 x 420 x 3.2mm', Base: 'Full Silicone Molded', Edges: '2.5D Rounded' }),
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80',
        'GLASS PAD',
        4.8,
        287,
        1
      ]
    ];

    const tx = db.transaction(() => {
      for (const p of products) insertProd.run(...p);
    });
    tx();
  }

  // 4. Seed Discounts
  const discCount = db.prepare('SELECT COUNT(*) as count FROM discounts').get().count;
  if (discCount === 0) {
    const insertDisc = db.prepare(`
      INSERT INTO discounts (code, description, discount_type, value, min_order, active, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insertDisc.run('NYPRO20', '20% off orders over ₹12,000 for global gamers', 'percent', 20, 12000, 1, '2027-12-31');
    insertDisc.run('GLOBAL10', '10% off storewide welcome discount', 'percent', 10, 0, 1, '2027-12-31');
    insertDisc.run('ESPORTS25', '₹2,000 flat off orders over ₹15,000', 'fixed', 2000, 15000, 1, '2027-12-31');
  }

  // 5. Seed Technical Blogs (3 in-depth technical articles with local generated images)
  const blogCount = db.prepare('SELECT COUNT(*) as count FROM blogs').get().count;
  if (blogCount === 0) {
    const insertBlog = db.prepare(`
      INSERT INTO blogs (title, slug, excerpt, content, cover_image, category, author, read_time, meta_keywords, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertBlog.run(
      '8000Hz Polling Rate & Motion Sync: Breaking Down Mouse Latency Physics',
      '8000hz-polling-rate-motion-sync-latency-physics',
      'A deep technical dive into USB HID interrupt intervals, PAW3950 sensor frame timing, and why 0.125ms polling eliminates micro-stutter on 360Hz+ OLED displays.',
      `## Why 1000Hz Is No Longer Enough for 360Hz–540Hz Esports Monitors

For over a decade, 1000Hz (1.0ms report interval) was the gold standard for competitive gaming mice. However, as competitive displays have scaled to 360Hz (2.77ms frame time) and 540Hz (1.85ms frame time), a 1000Hz mouse produces **uneven sample distribution per frame**—sometimes delivering 2 updates in one frame and 3 in the next. This temporal aliasing manifests as subtle crosshair micro-jitter during fast flicks.

### The Math Behind 8000Hz (0.125ms)
At **8000Hz**, the USB High-Speed (480 Mbps) endpoint polls the MCU every **125 microseconds (0.125ms)**. Over a 360Hz frame, your GPU receives ~22 evenly spaced cursor updates, reducing worst-case input-to-photon variance by **87.5%**.

### Motion Sync & SPI Frame Alignment
Modern flagship sensors like the **PAW3950** capture surface frames asynchronously. **Motion Sync** aligns the sensor's SPI readout with the exact USB SOF (Start of Frame) packet:
- **Without Motion Sync:** Sensor frames and USB polls drift out of phase, causing periodic 1ms latency spikes.
- **With 8K Motion Sync:** Frame alignment adds less than 0.06ms while guaranteeing deterministic 0.125ms intervals.

### CPU & USB Controller Considerations
Running 8KHz polling requires a direct root-hub USB 3.0+ port connected to the CPU lanes (avoiding chipset hubs or unpowered front-panel headers) and Windows 11 raw input buffering (\`WM_INPUT\`) to keep DPC latency low.`,
      '/images/blog-polling-rate.svg',
      'Hardware Engineering',
      'ny Lab Engineering Team',
      '6 min read',
      '8000Hz polling rate, gaming mouse latency, PAW3950, motion sync, esports mouse tech',
      '2026-12-15'
    );

    insertBlog.run(
      'Hall-Effect Magnetic Switches vs. Mechanical Contacts: Rapid Trigger Architecture',
      'hall-effect-magnetic-switches-rapid-trigger-architecture',
      'How analog Lorentz-force Hall sensors replace physical copper leaf springs to enable dynamic 0.1mm actuation, zero debounce delay, and sub-millisecond counter-strafing.',
      `## The Mechanical Debounce Bottleneck

Traditional mechanical switches rely on two gold-plated copper leaves colliding to close a circuit. Because metal physically bounces on impact ("chatter"), firmware must enforce a **5ms to 15ms debounce delay** before registering or releasing a keystroke.

### How Hall-Effect Magnetic Switches Work
Instead of physical contact, a Hall-Effect switch houses a permanent neodymium magnet inside the stem and a linear **Hall sensor** on the PCB beneath it. As you press the key, magnetic flux density ($B$) increases continuously—converting key travel (0.0mm to 4.0mm) into a high-resolution analog voltage curve sampled by an ADC.

### Rapid Trigger: Dynamic Reset Point
In tactical shooters like *Valorant* or *CS2*, stopping your character's momentum requires releasing a movement key and tapping the opposite direction (counter-strafing).
- **Fixed Mechanical Reset:** You must lift your finger past a static ~1.8mm reset point before the key deactivates.
- **ny Rapid Trigger (0.1mm):** The moment your finger moves upward by just **0.1mm** from any depth, the switch resets instantaneously—shaving **30–50ms** off every counter-strafe.

### Zero Debounce + 8KHz Matrix Scanning
Because there is no metal-on-metal contact bounce, Hall-Effect keyboards eliminate debounce delay completely, pairing with 8000Hz matrix scanning for sub-0.2ms end-to-end key registration.`,
      '/images/blog-hall-effect.svg',
      'Keyboard Architecture',
      'ny Switch R&D',
      '7 min read',
      'Hall effect keyboard, rapid trigger, magnetic switches, gaming keyboard latency, counter strafing',
      '2026-12-19'
    );

    insertBlog.run(
      'Planar Magnetic Drivers & HRTF Spatial Audio in Competitive FPS',
      'planar-magnetic-drivers-hrtf-spatial-audio-fps',
      'Why ultra-thin diaphragm planar drivers and personalized Head-Related Transfer Functions (HRTF) outperform traditional dynamic drivers for 3D footstep localization.',
      `## Why Dynamic Drivers Struggle with Transient Detail

Most gaming headsets use 40mm–50mm **dynamic cone drivers** driven by a central voice coil. Because the coil pushes only the center of the cone, the outer diaphragm flexes ("cone breakup"), smearing high-frequency transients—like the crisp *click* of a reload or distant footsteps over gravel.

### Planar Magnetic Physics
A **planar magnetic driver** suspends an ultra-thin, featherweight film diaphragm embedded with conductive traces between opposing arrays of neodymium magnets. Because the Lorentz force acts **uniformly across the entire surface**, planar drivers achieve:
1. **Near-zero harmonic distortion (< 0.1%)** even at high SPL.
2. **Instantaneous impulse response**, separating overlapping explosion bass from subtle mid-high audio cues.

### HRTF & Phase-Accurate 2.4GHz Wireless
Sound localization relies on **Interaural Time Difference (ITD)**—microsecond differences between when a sound hits your left and right ear—and **pinna spectral notches** modeled by HRTF. Combined with uncompressed 24-bit/96kHz 2.4GHz wireless (< 12ms latency), planar headsets deliver studio-grade 3D imaging without cable drag.`,
      '/images/blog-spatial-audio.svg',
      'Audio Engineering',
      'ny Acoustic Lab',
      '5 min read',
      'planar magnetic gaming headset, HRTF spatial audio, FPS footstep audio, low latency wireless headset',
      '2026-12-22'
    );
  }
}

module.exports = { db, initDb, sha1Hash };
