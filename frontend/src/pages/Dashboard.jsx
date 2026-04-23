import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const quotes = [
  "A budget is telling your money where to go instead of wondering where it went.",
  "Financial freedom is available to those who learn about it and work for it.",
  "Do not save what is left after spending, but spend what is left after saving.",
  "The secret to wealth is simple: find a way to do more for others than anyone else does.",
  "It's not how much money you make, but how much money you keep.",
];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const cards = [
    {
      icon: "🏦",
      label: "Accounts",
      description: "View and manage your connected bank accounts",
      path: "/accounts",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      icon: "💳",
      label: "Transactions",
      description: "Browse and search your recent transactions",
      path: "/transactions",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      icon: "📊",
      label: "Budgets",
      description: "Set and track your monthly budgets",
      path: "/budgets",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
  ];

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user?.name ? `, ${user.name}` : ""} 👋
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Here's your financial overview
          </p>
        </div>

        {/* Quote Card */}
        <div className="bg-brand-400 text-white rounded-xl p-6 mb-8 shadow">
          <p className="text-xs uppercase tracking-widest opacity-75 mb-2">💡 Quote of the day</p>
          <p className="text-lg font-medium leading-relaxed">"{randomQuote}"</p>
        </div>

        {/* Navigation Cards */}
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Quick Navigation</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {cards.map(({ icon, label, description, path, bg, border }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`${bg} border ${border} rounded-xl p-5 text-left hover:shadow-md transition`}
            >
              <div className="text-3xl mb-3">{icon}</div>
              <p className="font-semibold text-gray-800">{label}</p>
              <p className="text-sm text-gray-500 mt-1">{description}</p>
            </button>
          ))}
        </div>

      </div>
    </Layout>
  );
}