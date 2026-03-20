const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account',
      required: true,
      index: true,
    },
    plaidTransactionId: {
      type: String,
      unique: true,
      sparse: true,
    },
    name: {
      type: String,
      required: [true, 'Transaction name is required'],
      trim: true,
    },
    merchantName: {
      type: String,
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      // Positive = debit (expense), Negative = credit (income) — follows Plaid convention
    },
    category: {
      type: String,
      enum: [
        'Housing',
        'Food & Dining',
        'Transport',
        'Shopping',
        'Entertainment',
        'Health',
        'Education',
        'Investment',
        'Income',
        'Utilities',
        'Other',
      ],
      default: 'Other',
    },
    subCategory: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    isManual: {
      type: Boolean,
      default: false, // True if user added this manually (not from Plaid)
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    isPending: {
      type: Boolean,
      default: false,
    },
    location: {
      address: String,
      city: String,
      region: String,
      country: String,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: fast queries for a user's transactions sorted by date
TransactionSchema.index({ user: 1, date: -1 });
// For category-based analytics
TransactionSchema.index({ user: 1, category: 1, date: -1 });

module.exports = mongoose.model('Transaction', TransactionSchema);