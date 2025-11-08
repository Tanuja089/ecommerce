const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

const path = require('path');
app.use('/images', express.static(path.join(__dirname, '../src/Img')));
const PORT = 5000;

// Middleware
app.use(cors()); // Allow frontend requests
app.use(bodyParser.json());

// SQLite DB setup
const db = new sqlite3.Database('./ecommerce.db');

// Initialize DB tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER,
      qty INTEGER
    )
  `);
});

// Mock products (5-10 items)
const mockProducts = [
  { id: 1, name: 'Shoes', price: 50, image: '/images/Sandals.jpeg' },
  { id: 2, name: 'Top', price: 30, image: '/images/Top.jpeg' },
  { id: 3, name: 'Ring', price: 20, image: '/images/Ring.jpeg' },
  { id: 4, name: 'Dress', price: 80, image: '/images/KurtaSet.jpeg' },
  { id: 5, name: 'Sandals', price: 40, image: '/images/Sandals.jpeg' },
  { id: 6, name: 'Jewelry', price: 60, image: '/images/Ring.jpeg' },
  { id: 7, name: 'Accessories', price: 25, image: 'https://placehold.co/250x250/f8f9fa/343a40?text=Accessories' },
  { id: 8, name: 'Clothes', price: 70, image: '/images/KurtaSet.jpeg' },
];

// API 1: GET /api/products - Return 5-10 mock items
app.get('/api/products', (req, res) => {
  res.json(mockProducts);
});

// API 2: POST /api/cart - Add {productId, qty}
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });

  db.run('INSERT INTO cart (productId, qty) VALUES (?, ?)', [productId, qty], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, message: 'Item added to cart' });
  });
});

// API 3: DELETE /api/cart/:id - Remove item by ID
app.delete('/api/cart/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM cart WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item removed' });
  });
});

// API 4: GET /api/cart - Get cart items + total
app.get('/api/cart', (req, res) => {
  db.all('SELECT * FROM cart', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    // Calculate total (assuming product prices from mockProducts)
    let total = 0;
    const cartWithPrices = rows.map(item => {
  const product = mockProducts.find(p => p.id === item.productId);
  if (product) {
    total += product.price * item.qty;
    return { ...item, name: product.name, price: product.price, image: product.image, subtotal: product.price * item.qty };
  }
  return item;
});
    

    res.json({ items: cartWithPrices, total });
  });
});

// API 5: POST /api/checkout - {cartItems} -> Mock receipt (total, timestamp)
app.post('/api/checkout', (req, res) => {
  const { cartItems } = req.body;
  if (!cartItems || !Array.isArray(cartItems)) return res.status(400).json({ error: 'cartItems array required' });

  // Calculate total from cartItems
  let total = 0;
  cartItems.forEach(item => {
    const product = mockProducts.find(p => p.id === item.productId);
    if (product) total += product.price * item.qty;
  });

  // Mock receipt
  const receipt = {
    orderId: 'ORD-' + Date.now(),
    total,
    timestamp: new Date().toISOString(),
    items: cartItems
  };

  // Clear cart after checkout (optional)
  db.run('DELETE FROM cart', [], (err) => {
    if (err) console.error('Error clearing cart:', err);
  });

  res.json(receipt);
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});