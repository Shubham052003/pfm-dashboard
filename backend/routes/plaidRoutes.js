const express = require('express');
const router = express.Router();

const {
  createLinkToken,
  exchangePublicToken,
  getAccounts,
  getTransactions
} = require('../controllers/plaidController');

// 🔗 Plaid routes
router.post('/create-link-token', createLinkToken);
router.post('/exchange-public-token', exchangePublicToken);
router.get('/accounts', getAccounts);
router.post('/transactions', getTransactions);

module.exports = router;