import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const navItems = [
  { label: 'Overview',     icon: '⬛', path: '/dashboard' },
  { label: 'Transactions', icon: '⬛', path: '/transactions' },
  { label: 'Budgets',      icon: '⬛', path: '/budgets' },
  { label: 'Accounts',     icon: '⬛', path: '/accounts' },
  { label: 'Investments',  icon: '⬛', path: '/investments' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-100 flex flex-col">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-gray-100">
          <h1 className="text-xl font-medium text-gray-900">
            Fin<span className="text-brand-400">view</span>
          </h1>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center gap-3"
            >
              <span className="text-xs opacity-40">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 text-xs font-medium">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left text-xs text-gray-400 hover:text-red-500 px-1 py-1 transition-colors"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900">
              Good morning, {user?.name?.split(' ')[0]} 👋
            </h2>
            <p className="text-gray-500 mt-1 text-sm">Here's your financial overview</p>
          </div>

          {/* Placeholder metric cards */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Net worth',     value: '—',   sub: 'Link accounts to start' },
              { label: 'Monthly spend', value: '—',   sub: 'No data yet' },
              { label: 'Savings rate',  value: '—',   sub: 'No data yet' },
              { label: 'Accounts',      value: '0',   sub: 'Add your first account' },
            ].map((card) => (
              <div key={card.label} className="card p-5">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">{card.label}</p>
                <p className="text-2xl font-medium font-mono text-gray-900">{card.value}</p>
                <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
              </div>
            ))}
          </div>

          {/* Prompt to connect bank */}
          <div className="card p-8 text-center border-dashed">
            <p className="text-gray-400 text-sm mb-4">
              Connect your bank accounts via Plaid to see your full financial picture
            </p>
            <button className="btn-primary" style={{ width: 'auto', padding: '0.625rem 1.5rem' }}>
              Connect a bank account
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
