import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, LogOut, LayoutDashboard, History, Utensils } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-orange-600 hover:text-orange-700 transition">
            <Utensils className="h-7 w-7" />
            <span className="font-extrabold text-2xl tracking-tight text-slate-800">
              Food<span className="text-orange-500">ies</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link to="/" className="text-slate-600 hover:text-orange-500 font-medium transition">
              Restaurants
            </Link>

            {isAuthenticated ? (
              <>
                {/* User Options */}
                <Link to="/orders" className="text-slate-600 hover:text-orange-500 font-medium flex items-center gap-1 transition">
                  <History className="h-4 w-4" />
                  <span>My Orders</span>
                </Link>

                <Link to="/profile" className="text-slate-600 hover:text-orange-500 font-medium flex items-center gap-1 transition">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>

                {isAdmin && (
                  <Link to="/admin" className="bg-orange-50 text-orange-600 hover:bg-orange-100 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 transition">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Admin Panel</span>
                  </Link>
                )}

                {/* Cart Badge */}
                {!isAdmin && (
                  <Link to="/cart" className="relative p-2 text-slate-600 hover:text-orange-500 transition">
                    <ShoppingBag className="h-6 w-6" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-orange-500 text-white rounded-full text-xs font-bold w-5 h-5 flex items-center justify-center animate-pulse">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-rose-600 font-medium flex items-center gap-1 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-orange-500 font-medium transition">
                  Sign In
                </Link>
                <Link to="/register" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium shadow-md shadow-orange-100 transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
