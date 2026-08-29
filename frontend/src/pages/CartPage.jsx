import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage({ cartItems = [], onUpdateQty, onRemoveItem }) {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 49 || cartItems.length === 0 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-navy mb-6">Shopping Cart 🛒</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-sm max-w-lg mx-auto">
            <div className="text-5xl mb-4">🐾</div>
            <h2 className="text-xl font-bold text-navy mb-2">Your Cart is Empty</h2>
            <p className="text-xs text-gray-500 mb-6">Looks like you haven't added any pet supplies yet.</p>
            <Link
              to="/catalog"
              className="bg-amber hover:bg-amber-light text-navy font-bold px-6 py-3 rounded-full text-sm transition-colors inline-block shadow"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Item List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product._id}
                  className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center gap-4"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl border border-gray-100"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {item.product.vendor?.shopName || "PawMart Vendor"}
                    </span>
                    <h3 className="font-bold text-navy text-sm">{item.product.name}</h3>
                    <p className="text-xs text-amber font-extrabold mt-1">${item.product.price.toFixed(2)} each</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                      <button
                        onClick={() => onUpdateQty && onUpdateQty(item.product._id, Math.max(1, item.quantity - 1))}
                        className="px-2.5 py-1 text-xs font-bold text-navy hover:bg-gray-200"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-navy">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty && onUpdateQty(item.product._id, item.quantity + 1)}
                        className="px-2.5 py-1 text-xs font-bold text-navy hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-black text-navy w-16 text-right">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => onRemoveItem && onRemoveItem(item.product._id)}
                      className="text-coral hover:text-red-700 text-xs font-bold p-1"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm h-fit space-y-4">
              <h3 className="font-bold text-navy text-lg border-b border-gray-100 pb-3">Order Summary</h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} items)</span>
                  <span className="font-bold text-navy">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Estimated Shipping</span>
                  <span className="font-bold text-navy">
                    {shipping === 0 ? <span className="text-teal">FREE</span> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Smart Auto-Reorder Proposal Feature Banner */}
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <span>🔄</span>
                  <span>Proposal Smart Feature: Auto-Reorder</span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                  <input type="checkbox" className="accent-amber rounded" />
                  <span>Auto-Reorder food/litter every 30 days (Save 10%)</span>
                </label>
              </div>

              {/* PawPoints Loyalty Rewards Banner */}
              <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
                <span>🐾 Earn <strong>{Math.floor(total * 2)} PawPoints</strong></span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">$4.00 Value</span>
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                <span className="font-bold text-navy text-base">Total Due</span>
                <span className="font-black text-navy text-2xl">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-[#F5A623] hover:bg-amber-light text-black font-extrabold py-3.5 rounded-full text-sm transition-all shadow-lg hover:scale-105 cursor-pointer"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
