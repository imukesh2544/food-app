// routes/foods.js - Food Item Routes
const express = require('express');
const Food    = require('../models/Food');

const router = express.Router();

// ── GET /api/foods?restaurant=<id> ───────────
// Returns all foods for a given restaurant
router.get('/', async (req, res) => {
  try {
    const { restaurant, category } = req.query;
    const filter = { isAvailable: true };

    if (restaurant) filter.restaurant = restaurant;
    if (category)   filter.category   = { $regex: category, $options: 'i' };

    const foods = await Food.find(filter).populate('restaurant', 'name');
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/foods/:id ───────────────────────
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurant', 'name');
    if (!food) return res.status(404).json({ message: 'Food item not found' });
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
