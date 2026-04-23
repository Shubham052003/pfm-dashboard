exports.getTransactions = async (req, res) => {
  res.status(200).json([]);
};

exports.createTransaction = async (req, res) => {
  res.status(201).json({ _id: "123", message: "Transaction created" });
};

exports.updateTransaction = async (req, res) => {
  res.status(200).json({ message: "Transaction updated" });
};

exports.deleteTransaction = async (req, res) => {
  res.status(200).json({ message: "Transaction deleted" });
};