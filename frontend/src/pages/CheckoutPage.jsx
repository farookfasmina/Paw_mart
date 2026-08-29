import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CheckoutPage({ cartItems = [], onClearCart }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ street: "123 Pet Care Lane", city: "New York", state: "NY", zip: "10001" });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0) || 49.99;
  const shipping = subtotal > 49 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    if (onClearCart) onClearCart();
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center border border-gray-200 shadow-xl space-y-4">
          <div className="w-16 h-16 bg-teal/10 text-teal rounded-full flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h2 className="text-2xl font-black text-navy">Order Placed Successfully!</h2>
          <p className="text-xs text-gray-500">
            Order #PM-2026-8891 has been confirmed and dispatched to our delivery fleet.
          </p>
          <div className="bg-gray-50 p-4 rounded-xl text-left text-xs space-y-1">
            <p><span className="text-gray-400">Total Paid:</span> <span className="font-bold text-navy">${total.toFixed(2)}</span></p>
            <p><span className="text-gray-400">Payment:</span> <span className="font-bold text-navy uppercase">{paymentMethod}</span></p>
            <p><span className="text-gray-400">Delivery Address:</span> <span className="font-bold text-navy">{address.street}, {address.city}</span></p>
          </div>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              to="/order-tracking"
              className="w-full bg-[#046A38] hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-full block text-xs transition-all shadow-lg hover:scale-105"
            >
              🗺️ Track Order Live on Google Maps GPS →
            </Link>
            <Link
              to="/catalog"
              className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-full block text-xs transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-200 p-6 sm:p-10">
        <h1 className="text-2xl font-black text-navy mb-6">Multi-Vendor Checkout</h1>

        {/* Stepper Progress Header */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-6 mb-8 text-xs font-bold">
          <span className={step >= 1 ? "text-amber font-black" : "text-gray-400"}>1. Delivery Address</span>
          <span className="text-gray-300">→</span>
          <span className={step >= 2 ? "text-amber font-black" : "text-gray-400"}>2. Payment Method</span>
          <span className="text-gray-300">→</span>
          <span className={step >= 3 ? "text-amber font-black" : "text-gray-400"}>3. Review & Place</span>
        </div>

        <form onSubmit={handlePlaceOrder}>
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-bold text-navy text-sm">Shipping Address</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-gray-500 font-semibold mb-1">Street Address</label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-medium text-navy"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-medium text-navy"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 font-semibold mb-1">State / Province</label>
                  <input
                    type="text"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-medium text-navy"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 font-semibold mb-1">ZIP Code</label>
                  <input
                    type="text"
                    value={address.zip}
                    onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-medium text-navy"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-6 bg-navy hover:bg-navy-light text-white font-bold px-6 py-2.5 rounded-xl text-xs"
              >
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-bold text-navy text-sm">Select Payment Method</h3>
              <div className="space-y-3 text-xs">
                {[
                  { id: "card", label: "💳 Credit / Debit Card (Stripe / Gateway)" },
                  { id: "wallet", label: "👛 PawMart Wallet / Apple Pay" },
                  { id: "cod", label: "💵 Cash on Delivery (COD)" },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${
                      paymentMethod === pm.id ? "border-amber bg-amber/5 font-bold" : "border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pm"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="accent-amber"
                    />
                    <span>{pm.label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-gray-200 text-gray-700 font-bold px-4 py-2.5 rounded-xl text-xs"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-navy hover:bg-navy-light text-white font-bold px-6 py-2.5 rounded-xl text-xs"
                >
                  Review Order →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-bold text-navy text-sm">Review & Confirm</h3>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs space-y-2">
                <p><span className="text-gray-400">Shipping to:</span> {address.street}, {address.city}, {address.state} {address.zip}</p>
                <p><span className="text-gray-400">Payment:</span> <span className="uppercase font-bold">{paymentMethod}</span></p>
                <p><span className="text-gray-400">Total Amount:</span> <span className="font-black text-navy text-sm">${total.toFixed(2)}</span></p>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-gray-200 text-gray-700 font-bold px-4 py-2.5 rounded-xl text-xs"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="bg-amber hover:bg-amber-light text-navy font-black px-8 py-3 rounded-xl shadow-md text-xs"
                >
                  Place Order Now 🎉
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
