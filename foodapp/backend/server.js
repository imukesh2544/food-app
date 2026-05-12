// ============================================
// server.js - Main Express Server Entry Point
// ============================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ── Middleware ──────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// ── Routes ──────────────────────────────────
app.use('/api/auth',        require('./routes/auth'));
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/foods',       require('./routes/foods'));
app.use('/api/cart',        require('./routes/cart'));
app.use('/api/orders',      require('./routes/orders'));

// ── Health Check ────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// ── Root ────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'FoodApp API is running 🚀' });
});

// ── MongoDB Connection + Server Start ───────
const PORT    = process.env.PORT    || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodapp';

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    // Seed sample data on first run
    await require('./config/seed')();
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
