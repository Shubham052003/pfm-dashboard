const plaidClient = require("../config/plaid");
const categorizeTransaction = require("../utils/categorizeTransaction");
const Transaction = require("../models/Transaction");

// GLOBAL TOKEN (for demo)
let ACCESS_TOKEN = null;

/**
 * STEP 1: Create Link Token
 */
exports.createLinkToken = async (req, res) => {
  try {
    const response = await plaidClient.linkTokenCreate({
      user: {
        client_user_id: "user-id-123",
      },
      client_name: "PFM Dashboard",
      products: ["transactions"],
      country_codes: ["US"],
      language: "en",
    });

    res.json({ link_token: response.data.link_token });
  } catch (error) {
    console.error("Link Token Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to create link token",
    });
  }
};

/**
 * STEP 2: Exchange Public Token
 */
exports.exchangePublicToken = async (req, res) => {
  try {
    const { public_token } = req.body;

    const response = await plaidClient.itemPublicTokenExchange({
      public_token,
    });

    ACCESS_TOKEN = response.data.access_token;

    res.json({ success: true });
  } catch (error) {
    console.error("Token Exchange Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to exchange token",
    });
  }
};

/**
 * STEP 3: Get Accounts
 */
exports.getAccounts = async (req, res) => {
  try {
    if (!ACCESS_TOKEN) {
      return res.status(400).json({ error: "No bank connected" });
    }

    const response = await plaidClient.accountsGet({
      access_token: ACCESS_TOKEN,
    });

    res.json({
      accounts: response.data.accounts,
    });
  } catch (error) {
    console.error("Accounts Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to fetch accounts",
    });
  }
};

/**
 * STEP 4: Get Transactions + Categorize + Save
 */
exports.getTransactions = async (req, res) => {
  try {
    if (!ACCESS_TOKEN) {
      return res.status(400).json({
        error: "No bank connected",
      });
    }

    const response = await plaidClient.transactionsGet({
      access_token: ACCESS_TOKEN,
      start_date: "2024-01-01",
      end_date: "2024-12-31",
    });

    const transactions = response.data.transactions;

    const formattedTransactions = transactions.map((txn) => ({
      plaidTransactionId: txn.transaction_id,
      name: txn.name,
      merchantName: txn.merchant_name || txn.name,
      amount: txn.amount,
      date: new Date(txn.date),
      category: categorizeTransaction(txn.name),
      isPending: txn.pending,
      isManual: false,
    }));

    // Save safely (no duplicates)
    for (const txn of formattedTransactions) {
      await Transaction.updateOne(
        { plaidTransactionId: txn.plaidTransactionId },
        txn,
        { upsert: true }
      );
    }

    res.json({
      transactions: formattedTransactions,
    });
  } catch (error) {
    console.error("Transactions Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to fetch transactions",
    });
  }
};