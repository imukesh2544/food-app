// routes/cart.js - In-memory Cart (per-user session)
// For production, store cart in Redis or MongoDB
const express = require('express');
const Food    = require('../models/Food');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Simple in-memory store: { userId: [ { food, quantity } ] }
const carts = {};

// ── GET /api/cart ────────────────────────────
router.get('/', protect, async (req, res) => {
  const userId = req.user._id.toString();
  res.json(carts[userId] || []);
});

// ── POST /api/cart ───────────────────────────
// Body: { foodId, quantity }
router.post('/', protect, async (req, res) => {
  try {
    const { foodId, quantity = 1 } = req.body;
    const userId = req.user._id.toString();

    const food = await Food.findById(foodId).populate('restaurant', 'name _id');
    if (!food) return res.status(404).json({ message: 'Food not found' });

    if (!carts[userId]) carts[userId] = [];
    const cart = carts[userId];

    const existing = cart.find((i) => i.food._id.toString() === foodId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ food, quantity });
    }

    res.json(carts[userId]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/cart/:foodId ────────────────────
// Body: { quantity }  — set new quantity (0 = remove)
router.put('/:foodId', protect, (req, res) => {
  const userId = req.user._id.toString();
  const { quantity } = req.body;

  if (!carts[userId]) return res.json([]);

  if (quantity <= 0) {
    carts[userId] = carts[userId].filter(
      (i) => i.food._id.toString() !== req.params.foodId
    );
  } else {
    const item = carts[userId].find(
      (i) => i.food._id.toString() === req.params.foodId
    );
    if (item) item.quantity = quantity;
  }

  res.json(carts[userId]);
});

// ── DELETE /api/cart ─────────────────────────
// Clear entire cart
router.delete('/', protect, (req, res) => {
  const userId = req.user._id.toString();
  carts[userId] = [];
  res.json([]);
});

module.exports = router;
