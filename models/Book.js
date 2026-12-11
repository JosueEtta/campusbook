const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    author: { type: String, required: [true, 'Author is required'], trim: true },
    price: { type: Number, min: [0, 'Price cannot be negative'], default: 0 },
    status: {
      type: String,
      enum: { values: ['available', 'sold'], message: 'Status must be available or sold' },
      default: 'available',
    },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // challenge extension
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
