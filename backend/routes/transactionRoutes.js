const express = require('express');
const router = express.Router();

// ✅ ALWAYS IMPORT FIRST (TOP OF FILE)
const auth = require('../middleware/auth');

const {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transactionController');

// ✅ THEN USE THEM
router.get('/', auth, getTransactions);
router.post('/', auth, createTransaction);
router.put('/:id', auth, updateTransaction);
router.delete('/:id', auth, deleteTransaction);

module.exports = router;