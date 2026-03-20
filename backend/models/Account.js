const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // Index for fast lookups by user
    },
    plaidAccountId: {
      type: String,
      unique: true,
      sparse: true, // Allow null for manually added accounts
    },
    name: {
      type: String,
      required: [true, 'Account name is required'],
      trim: true,
    },
    officialName: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ['depository', 'credit', 'investment', 'loan', 'other'],
      required: true,
    },
    subtype: {
      type: String,
      enum: ['checking', 'savings', 'credit card', 'brokerage', 'ira', 'mortgage', 'other'],
      default: 'other',
    },
    balance: {
      current: { type: Number, default: 0 },
      available: { type: Number, default: null },
      limit: { type: Number, default: null }, // For credit cards
    },
    currency: {
      type: String,
      default: 'INR',
    },
    institution: {
      name: { type: String },
      institutionId: { type: String },
    },
    mask: {
      type: String, // Last 4 digits of account number
      maxlength: 4,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual: net balance (useful for credit accounts where balance is negative)
AccountSchema.virtual('netBalance').get(function () {
  return this.type === 'credit' ? -(this.balance.current) : this.balance.current;
});

module.exports = mongoose.model('Account', AccountSchema);