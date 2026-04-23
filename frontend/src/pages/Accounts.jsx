import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { getAccounts } from "../api/plaid";
import PlaidLinkButton from "../components/PlaidLinkButton";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAccounts = async () => {
    try {
      const data = await getAccounts();
      setAccounts(data.accounts || []);
    } catch (err) {
      console.error("Accounts error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const typeStyles = {
    depository: { bg: "bg-blue-50", border: "border-blue-200", icon: "🏦" },
    credit:     { bg: "bg-red-50",  border: "border-red-200",  icon: "💳" },
    investment: { bg: "bg-green-50",border: "border-green-200",icon: "📈" },
    loan:       { bg: "bg-yellow-50",border: "border-yellow-200",icon: "🏠"},
  };

  const getStyle = (type) =>
    typeStyles[type?.toLowerCase()] || { bg: "bg-gray-50", border: "border-gray-200", icon: "💰" };

  const totalBalance = accounts.reduce(
    (sum, acc) => sum + (acc.balances?.current || 0), 0
  );

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Accounts</h1>
          <PlaidLinkButton />
        </div>

        {/* Total Balance Card */}
        {accounts.length > 0 && (
          <div className="bg-brand-400 text-white rounded-xl p-6 mb-6 shadow">
            <p className="text-sm opacity-75">Total Balance</p>
            <p className="text-3xl font-bold mt-1">
              ₹ {totalBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm opacity-75 mt-1">{accounts.length} account{accounts.length > 1 ? "s" : ""} connected</p>
          </div>
        )}

        {/* Accounts List */}
        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading accounts...</div>
        ) : accounts.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-xl shadow p-12 text-center">
            <p className="text-5xl mb-4">🏦</p>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">No accounts connected</h2>
            <p className="text-sm text-gray-400 mb-6">
              Connect your bank to see your accounts and balances here.
            </p>
            <PlaidLinkButton />
          </div>
        ) : (
          <div className="grid gap-4">
            {accounts.map((acc) => {
              const { bg, border, icon } = getStyle(acc.type);
              return (
                <div
                  key={acc.account_id}
                  className={`${bg} border ${border} rounded-xl p-5 flex items-center justify-between shadow-sm`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{icon}</div>
                    <div>
                      <p className="font-semibold text-gray-800">{acc.name}</p>
                      <p className="text-xs text-gray-500 capitalize mt-0.5">
                        {acc.type} · {acc.subtype} · ••••{acc.mask}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800 text-lg">
                      ₹ {acc.balances?.current?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </p>
                    {acc.balances?.available != null && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        ₹ {acc.balances.available.toLocaleString("en-IN", { minimumFractionDigits: 2 })} available
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </Layout>
  );
}