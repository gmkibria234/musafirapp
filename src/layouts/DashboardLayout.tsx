import { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  LayoutDashboard,
  DollarSign,
  TrendingDown,
  Users,
  UserCog,
  Package,
  BarChart3,
  LogOut,
  Menu,
  X,
  Wallet,
  Settings,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import musafirLogo from '../assets/musafir-logo.png';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isManager = currentUser?.role === 'manager';

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['manager', 'partner'] },
    { icon: DollarSign, label: 'Income', path: '/income', roles: ['manager', 'partner'] },
    { icon: TrendingDown, label: 'Expenses', path: '/expenses', roles: ['manager', 'partner'] },
    { icon: TrendingDown, label: 'Due', path: '/due', roles: ['manager', 'partner'] },
    { icon: Wallet, label: 'Dividends', path: '/dividends', roles: ['partner'] },
    { icon: Package, label: 'Item List', path: '/items', roles: ['manager', 'partner'] },
    { icon: Users, label: 'Partners', path: '/partners', roles: ['partner'] },
    { icon: UserCog, label: 'Staff', path: '/staff', roles: ['manager', 'partner'] },
    { icon: BarChart3, label: 'Reports', path: '/reports', roles: ['partner'] },
    { icon: Users, label: 'Users', path: '/users', roles: ['partner'] },
    { icon: Settings, label: 'Settings', path: '/settings', roles: ['partner'] },
  ];

  const filteredMenuItems = menuItems.filter(item => {
    if (!currentUser) {
      return item.roles.includes('manager');
    }

    const allowedPages = currentUser.allowedPages || [];
    const pageKey = item.path.replace('/', '') || 'dashboard';
    return (
      item.roles.includes(currentUser.role) &&
      (allowedPages.length === 0 || allowedPages.includes(pageKey))
    );
  });

  const closeSidebar = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 overflow-hidden transition-colors">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed md:relative w-64 h-full bg-gradient-to-b from-indigo-800 to-indigo-900 text-white shadow-2xl flex flex-col z-50"
          >
            <div className="p-6 border-b border-indigo-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={musafirLogo} 
                  alt="Musafir Logo" 
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h2 className="text-xl font-bold">Musafir Hotel</h2>
                  <p className="text-indigo-200 text-sm">& Restaurant</p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="md:hidden p-2 hover:bg-indigo-700 rounded-lg transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
              {filteredMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeSidebar}
                    className={`flex items-center px-6 py-3 transition-all ${
                      isActive
                        ? 'bg-indigo-700 border-l-4 border-yellow-400'
                        : 'hover:bg-indigo-700/50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-indigo-700">
              <div className="bg-indigo-700/50 rounded-lg p-4 mb-3">
                <p className="text-sm text-indigo-200">Logged in as</p>
                <p className="font-semibold">{currentUser?.name}</p>
                <p className="text-xs text-indigo-300 capitalize">{currentUser?.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-slate-900 shadow-sm border-b border-gray-100 dark:border-slate-800 z-30 transition-colors">
          <div className="flex items-center justify-between px-4 md:px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-slate-400">Currency</p>
                <p className="font-bold text-lg">৳ (Taka)</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50/60 dark:bg-slate-950 transition-colors">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
