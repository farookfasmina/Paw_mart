import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-gray-300 pt-12 pb-6 border-t border-navy-light mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-white tracking-tight">PawMart</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            The trusted multi-vendor pet marketplace for food, toys, health care, and premium accessories for dogs, cats, birds, fish, and small pets.
          </p>
          <div className="flex gap-3 text-lg text-amber">
            <span>🐶</span> <span>🐱</span> <span>🦜</span> <span>🐠</span> <span>🐹</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Shop Categories</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/catalog?pet=dog" className="hover:text-amber transition-colors">Dog Supplies & Nutrition</Link></li>
            <li><Link to="/catalog?pet=cat" className="hover:text-amber transition-colors">Cat Food & Toys</Link></li>
            <li><Link to="/catalog?category=Healthcare" className="hover:text-amber transition-colors">Pet Healthcare & Supplements</Link></li>
            <li><Link to="/catalog?category=Grooming" className="hover:text-amber transition-colors">Grooming & Hygiene</Link></li>
            <li><Link to="/catalog?category=Accessories" className="hover:text-amber transition-colors">Beds, Collars & Leashes</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Proposal Architecture & Team</h4>
          <ul className="space-y-2 text-xs mb-3">
            <li><Link to="/proposal-info" className="text-amber font-bold hover:underline">📄 Architecture & MongoDB ERD</Link></li>
            <li><Link to="/order-tracking" className="text-emerald-400 font-bold hover:underline">🗺️ Live Google Maps GPS Tracking</Link></li>
            <li><Link to="/vendor/dashboard" className="hover:text-amber transition-colors">🏪 Vendor Store Management</Link></li>
            <li><Link to="/delivery/dashboard" className="hover:text-amber transition-colors">🚚 Delivery Partner Portal</Link></li>
            <li><Link to="/admin/dashboard" className="hover:text-amber transition-colors">🛡️ Admin Security Portal</Link></li>
          </ul>
          <div className="bg-navy p-3 rounded-2xl border border-navy-light text-[11px] text-gray-300">
            <span className="font-bold text-amber block mb-1">Presentation Team Credits:</span>
            F.F. Fasmina • S.F. Saheela • S.M. Sukry • M.S. Labeeba
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">PawMart Guarantee</h4>
          <p className="text-xs text-gray-400 mb-3">
            Subscribe for exclusive vendor discounts, restock alerts & pet care tips.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-navy-light text-xs text-white px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-amber w-full"
            />
            <button className="bg-amber hover:bg-amber-light text-navy text-xs font-bold px-3 py-2 rounded transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-navy-light/50 text-center sm:flex sm:justify-between sm:items-center text-xs text-gray-500">
        <p>© 2026 PawMart Pet Marketplace Inc. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2 sm:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Vendor Guidelines</span>
        </div>
      </div>
    </footer>
  );
}
