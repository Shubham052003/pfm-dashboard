const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  limit: {
    type: Number,
    required: true,
  },

  month: {
    type: String, // Example: "2026-04"
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Budget", budgetSchema);