import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Briefcase, Settings, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const { state, logout } = useAuth();

  if (!state.isAuthenticated) {
    return null;
  }

  const getNavItems = () => {
    switch (state.user?.role) {
      case 'customer':
        return [
          { path: '/', label: 'Home', icon: Home },
          { path: '/services', label: 'Services', icon: Settings },
          { path: '/user-dashboard', label: 'My Bookings', icon: User },
        ];
      case 'professional':
        return [
          { path: '/professional-dashboard', label: 'Dashboard', icon: Briefcase },
        ];
      case 'admin':
        return [
          { path: '/admin-dashboard', label: 'Admin Dashboard', icon: Shield },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Settings className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">HomeServices</span>
          </Link>

          <div className="flex items-center space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors duration-200 ${
                  location.pathname === path
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}

            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              <div className="text-sm">
                <div className="font-medium text-gray-800">{state.user?.name}</div>
                <div className="text-gray-600 capitalize">{state.user?.role}</div>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}


