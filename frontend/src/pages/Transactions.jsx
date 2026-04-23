import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { getTransactions } from "../api/plaid";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();
        setTransactions(data.transactions || []);
      } catch (err) {
        console.error("Transactions error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const filtered = transactions.filter((t) =>
    t.name?.toLowerCase().includes(filter.toLowerCase())
  );

  const totalSpent = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <Layout>
      <div>
        <h1 className="text-2xl font-bold mb-6">Transactions</h1>

        {/* Summary Card */}
        <div className="bg-brand-400 text-white p-6 rounded-xl mb-6 shadow">
          <h2 className="text-lg">Total Spent</h2>
          <p className="text-3xl font-bold mt-1">
            ₹ {totalSpent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm mt-1 opacity-80">{transactions.length} transactions</p>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search transactions..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        {/* List */}
        <div className="bg-white rounded-xl shadow">
          {loading ? (
            <p className="text-gray-500 p-6">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-gray-500 p-6">No transactions found</p>
          ) : (
            filtered.map((t) => (
              <div
                key={t.transaction_id}
                className="flex justify-between items-center px-6 py-4 border-b border-gray-100 last:border-none"
              >
                <div>
                  <p className="font-medium text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {t.category?.[0] ?? "Uncategorized"} · {t.date}
                  </p>
                </div>
                <span
                  className={`font-semibold ${
                    t.amount < 0 ? "text-brand-400" : "text-gray-800"
                  }`}
                >
                  {t.amount < 0 ? "+" : "-"} ₹{" "}
                  {Math.abs(t.amount).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}