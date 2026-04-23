import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
    { to: "/", label: "🏠 Dashboard" },
    { to: "/accounts", label: "🏦 Accounts" },
    { to: "/transactions", label: "💳 Transactions" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-900 text-white p-5 flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-bold mb-8">💰 PFM</h1>
          <nav className="space-y-2">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`block px-3 py-2 rounded-lg transition ${
                  pathname === to
                    ? "bg-brand-400 text-white"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout at bottom */}
        <button
          onClick={handleLogout}
          className="text-sm text-gray-400 hover:text-white text-left px-3 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          🚪 Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">
        {children}
      </div>

    </div>
  );
}