const Budget = require("../models/Budget");

// ✅ CREATE
exports.createBudget = async (req, res) => {
  try {
    const { userId, category, limit, month } = req.body;

    const budget = await Budget.create({
      userId,
      category,
      limit,
      month,
    });

    res.json(budget);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create budget" });
  }
};

// ✅ READ
exports.getBudgets = async (req, res) => {
  try {
    const { userId, month } = req.query;

    const budgets = await Budget.find({ userId, month });

    res.json(budgets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch budgets" });
  }
};

// ✅ UPDATE
exports.updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { limit } = req.body;

    const updated = await Budget.findByIdAndUpdate(
      id,
      { limit },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update budget" });
  }
};

// ✅ DELETE
exports.deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;

    await Budget.findByIdAndDelete(id);

    res.json({ message: "Budget deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete budget" });
  }
};