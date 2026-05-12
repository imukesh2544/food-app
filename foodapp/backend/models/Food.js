// models/Food.js - MongoDB Food Item Schema
const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true },
    description:  { type: String, default: '' },
    price:        { type: Number, required: true },
    category:     { type: String, default: 'Main Course' }, // Starter, Main, Dessert, Beverage
    image:        { type: String, default: '' },
    isVeg:        { type: Boolean, default: false },
    isAvailable:  { type: Boolean, default: true },
    restaurant:   { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    rating:       { type: Number, default: 4.0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Food', foodSchema);
