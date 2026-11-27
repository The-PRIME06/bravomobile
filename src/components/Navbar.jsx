import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Smartphone, ShieldCheck } from 'lucide-react';

export default function Navbar({
  searchQuery,
  setSearchQuery,
  wishlistCount,
  cartCount,
  onOpenCart,
  isAdmin,
}) {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-sm">
            <Smartphone className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">
            Bravo <span className="text-[#2563EB]">Mobile</span>
          </span>
        </Link>

        {/* Search Input (Home page) */}
        {location.pathname === '/' ? (
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Aksessuar yoki telefon modeli (masalan: iPhone 15 Pro)..."
              className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:bg-white transition"
            />
          </div>
        ) : (
          <div className="hidden md:block flex-1" />
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/wishlist"
            className="relative p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            title="Sevimlilar"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            title="Savatcha"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {isAdmin ? (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>Admin</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-medium hover:bg-blue-700 transition shadow-sm"
            >
              <User className="w-4 h-4" />
              <span>Kirish</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Search */}
      {location.pathname === '/' && (
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mahsulot yoki model (iPhone 15, S24)..."
              className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>
      )}
    </header>
  );
}
