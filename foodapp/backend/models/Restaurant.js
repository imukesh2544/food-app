// models/Restaurant.js - MongoDB Restaurant Schema
const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true },
    cuisine:  { type: String, required: true },        // e.g. "Indian, Chinese"
    rating:   { type: Number, default: 4.0, min: 0, max: 5 },
    deliveryTime: { type: String, default: '30-45 min' },
    minOrder:     { type: Number, default: 0 },
    deliveryFee:  { type: Number, default: 0 },
    image:    { type: String, default: '' },
    address:  { type: String, default: '' },
    isOpen:   { type: Boolean, default: true },
    tags:     [String],                                 // e.g. ["Veg", "Trending"]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);
