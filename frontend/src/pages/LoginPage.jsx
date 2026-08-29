import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/slices/authSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) {
      const role = result.payload?.role || "customer";
      if (role === "vendor") navigate("/vendor/dashboard");
      else if (role === "admin") navigate("/admin/dashboard");
      else if (role === "delivery") navigate("/delivery/dashboard");
      else navigate("/catalog");
    }
  };

  const handleDemoLogin = async (role) => {
    const demoCreds = {
      customer: { email: "customer@pawmart.com", password: "password123" },
      vendor: { email: "vendor@pawmart.com", password: "password123" },
      admin: { email: "admin@pawmart.com", password: "password123" },
      delivery: { email: "customer@pawmart.com", password: "password123" },
    };
    const creds = demoCreds[role];
    setEmail(creds.email);
    setPassword(creds.password);
    const result = await dispatch(loginUser(creds));
    if (loginUser.fulfilled.match(result)) {
      const userRole = result.payload?.role || role;
      if (userRole === "vendor") navigate("/vendor/dashboard");
      else if (userRole === "admin") navigate("/admin/dashboard");
      else if (userRole === "delivery") navigate("/delivery/dashboard");
      else navigate("/catalog");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-lg space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-amber rounded-full flex items-center justify-center text-2xl mx-auto mb-2">
            🐾
          </div>
          <h2 className="text-2xl font-black text-navy">Welcome Back</h2>
          <p className="text-xs text-gray-500 mt-1">Sign in to your PawMart account</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2.5 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2.5 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-amber hover:bg-amber-light text-navy font-black py-3 rounded-xl shadow transition-colors text-xs uppercase tracking-wider"
          >
            {status === "loading" ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Demo Fast Login Buttons */}
        <div className="border-t border-gray-100 pt-4 text-center">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">Instant Demo Login</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleDemoLogin("customer")}
              className="bg-gray-100 hover:bg-gray-200 text-navy font-semibold py-1.5 px-2 rounded-lg text-[11px]"
            >
              🐶 Customer Demo
            </button>
            <button
              onClick={() => handleDemoLogin("vendor")}
              className="bg-amber/20 hover:bg-amber/30 text-navy-dark font-semibold py-1.5 px-2 rounded-lg text-[11px]"
            >
              🏪 Vendor Demo
            </button>
            <button
              onClick={() => handleDemoLogin("admin")}
              className="bg-teal/20 hover:bg-teal/30 text-teal font-semibold py-1.5 px-2 rounded-lg text-[11px]"
            >
              🛡️ Admin Demo
            </button>
            <button
              onClick={() => handleDemoLogin("delivery")}
              className="bg-purple-100 hover:bg-purple-200 text-purple-900 font-semibold py-1.5 px-2 rounded-lg text-[11px]"
            >
              🚚 Delivery Demo
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-teal hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
}
