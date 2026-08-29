import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import VetChatModal from "./VetChatModal";

export default function Navbar({ cartCount = 0 }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isVetModalOpen, setIsVetModalOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="w-full bg-[#FAFAFA] text-gray-800 sticky top-0 z-50 transition-all shadow-xs">
      {/* 1. Top Mini Contact Bar - Shifted Down with More Top Margin */}
      <div
        className="top-contact-bar max-w-7xl mx-auto flex flex-wrap justify-between items-center mt-4"
        style={{
          marginTop: "16px",
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          borderColor: "color-mix(in oklab, var(--color-gray-200) 50%, transparent)",
          paddingBlock: "var(--spacing, 0.25rem)",
          paddingInline: "calc(var(--spacing, 0.25rem) * 10)",
          fontSize: "11px",
          fontWeight: "var(--font-weight-medium, 500)",
          color: "var(--color-gray-500)",
        }}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
            <span className="text-gray-400">📞</span>
            <span>+379 871-8371</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
            <span className="text-gray-400">✉️</span>
            <span>support@pawmart.com</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-gray-500">
          <span className="text-gray-400">📍</span>
          <span>8592 Fairground St. Tallahassee, FL 32303</span>
        </div>
      </div>

      {/* 2. Floating Pill Navbar Card - Reduced Height & Compact Spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5">
        <div className="bg-black/95 backdrop-blur-2xl rounded-full px-6 py-2 shadow-xl shadow-black/20 border border-black/80 text-white flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-amber flex items-center justify-center text-black font-black text-base group-hover:scale-105 transition-transform shadow">
              🐾
            </div>
            <span className="text-xl font-black tracking-tight text-white group-hover:text-amber transition-colors">
              PawMart
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-xs font-bold text-gray-300">
            <Link
              to="/"
              className={`relative py-0.5 transition-colors ${
                isActive("/") ? "text-amber font-black border-b-2 border-amber" : "hover:text-white"
              }`}
            >
              Home
            </Link>
            <Link
              to="/catalog"
              className={`relative py-0.5 transition-colors ${
                isActive("/catalog") ? "text-amber font-black border-b-2 border-amber" : "hover:text-white"
              }`}
            >
              Shop
            </Link>
            <Link
              to="/order-tracking"
              className={`relative py-0.5 transition-colors ${
                isActive("/order-tracking") ? "text-amber font-black border-b-2 border-amber" : "hover:text-white"
              }`}
            >
              Live Tracking
            </Link>
            <button
              onClick={() => setIsVetModalOpen(true)}
              className="text-[#046A38] bg-emerald-100 hover:bg-emerald-200 px-3 py-1 rounded-full font-black transition-all flex items-center gap-1 shadow-sm"
            >
              <span>🩺</span> Live Vet Chat
            </button>
            <Link
              to="/proposal-info"
              className="hover:text-white transition-colors text-amber/90"
            >
              Architecture & ERD
            </Link>
          </nav>

          {/* Search, Wishlist & Cart Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Slim Search Input Pill */}
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:flex items-center">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-neutral-800/90 text-white placeholder-gray-400 text-[11px] pl-3.5 pr-8 py-1.5 rounded-full w-44 lg:w-60 focus:outline-none focus:ring-1 focus:ring-amber border border-neutral-700 focus:border-amber transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-1 w-6 h-6 bg-amber hover:bg-amber-light text-black rounded-full flex items-center justify-center text-[10px] font-black transition-colors"
              >
                🔍
              </button>
            </form>

            {/* Wishlist Icon */}
            <button className="relative p-1.5 text-gray-300 hover:text-amber transition-colors text-sm">
              ♡
              <span className="absolute -top-1 -right-1 bg-amber text-black text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Cart Icon */}
            <Link to="/cart" className="relative p-1.5 text-gray-300 hover:text-amber transition-colors text-sm">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-coral text-white text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account / Portal Links */}
            {user ? (
              <div className="flex items-center gap-2 border-l border-neutral-700 pl-3">
                <span className="text-xs font-bold text-white hidden lg:inline">{user.name}</span>
                {user.role === "vendor" && (
                  <Link to="/vendor/dashboard" className="text-[11px] bg-amber text-black font-bold px-2.5 py-0.5 rounded-full">
                    Vendor
                  </Link>
                )}
                {user.role === "admin" && (
                  <Link to="/admin/dashboard" className="text-[11px] bg-teal text-white font-bold px-2.5 py-0.5 rounded-full">
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-[11px] bg-neutral-800 hover:bg-red-600 text-gray-300 font-bold px-2.5 py-0.5 rounded-full transition-colors"
                >
                  Exit
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-xs bg-amber hover:bg-amber-light text-black font-black px-4 py-1.5 rounded-full transition-colors hidden sm:inline-block shadow"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Proposal Feature 6: Live Vet-Chat Consultation Modal */}
      <VetChatModal isOpen={isVetModalOpen} onClose={() => setIsVetModalOpen(false)} />
    </header>
  );
}
