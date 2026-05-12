// models/Order.js - MongoDB Order Schema
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  food:     { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
  name:     String,
  price:    Number,
  quantity: Number,
});

const orderSchema = new mongoose.Schema(
  {
    user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    items:      [orderItemSchema],
    totalAmount: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'pending',
    },
    deliveryAddress: { type: String, required: true },
    paymentMethod:   { type: String, default: 'cash_on_delivery' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
