const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

exports.getDashboardData = async (req, res) => {
  try {
    // 1️⃣ Fetch data from DB
    const accounts = await Account.find();
    const transactions = await Transaction.find();

    // 2️⃣ Calculate Net Worth
    let netWorth = 0;
    accounts.forEach(acc => {
      netWorth += acc.balances?.current || 0;
    });

    // 3️⃣ Monthly Spending (last 30 days)
    const now = new Date();
    const last30Days = new Date();
    last30Days.setDate(now.getDate() - 30);

    const recentTransactions = transactions.filter(tx => {
      return new Date(tx.date) >= last30Days;
    });

    const monthlySpending = recentTransactions.reduce((total, tx) => {
      return total + (tx.amount || 0);
    }, 0);

    // 4️⃣ Category Breakdown
    const categoryMap = {};

    recentTransactions.forEach(tx => {
      const category = tx.category || "Other";

      if (!categoryMap[category]) {
        categoryMap[category] = 0;
      }

      categoryMap[category] += tx.amount || 0;
    });

    const categoryBreakdown = Object.keys(categoryMap).map(key => ({
      category: key,
      amount: categoryMap[key],
    }));

    // 5️⃣ Final Response
    res.json({
      netWorth,
      monthlySpending,
      categoryBreakdown,
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({
      error: error.message || "Server Error",
    });
  }
};