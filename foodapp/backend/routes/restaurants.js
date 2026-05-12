// routes/restaurants.js - Restaurant CRUD Routes
const express    = require('express');
const Restaurant = require('../models/Restaurant');

const router = express.Router();

// ── GET /api/restaurants ─────────────────────
// Returns all open restaurants (optionally filter by cuisine)
router.get('/', async (req, res) => {
  try {
    const { cuisine, search } = req.query;
    const filter = { isOpen: true };

    if (cuisine) filter.cuisine = { $regex: cuisine, $options: 'i' };
    if (search)  filter.name    = { $regex: search,  $options: 'i' };

    const restaurants = await Restaurant.find(filter).sort({ rating: -1 });
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/restaurants/:id ─────────────────
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
