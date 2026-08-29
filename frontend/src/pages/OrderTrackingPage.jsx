import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function OrderTrackingPage() {
  const [orderStatus, setOrderStatus] = useState("In Transit");
  const [etaMinutes, setEtaMinutes] = useState(14);
  const [driverLocation, setDriverLocation] = useState({ x: 35, y: 45 });

  // Simulate real-time GPS movement along map route
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverLocation((prev) => {
        const nextX = Math.min(prev.x + 1.2, 78);
        const nextY = Math.min(prev.y + 0.8, 70);
        return { x: nextX, y: nextY };
      });

      setEtaMinutes((prev) => Math.max(prev - 1, 2));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: "Order Confirmed", time: "10:15 AM", completed: true },
    { label: "Store Dispatched", time: "10:35 AM", completed: true },
    { label: "In Transit (Live GPS)", time: "10:48 AM", completed: true, active: true },
    { label: "Out for Delivery", time: "Est. 11:05 AM", completed: false },
    { label: "Doorstep Delivered", time: "Est. 11:15 AM", completed: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/60 shadow-sm">
          <div>
            <span className="text-xs font-bold text-amber uppercase tracking-wider">Live Google Maps Tracking</span>
            <h1 className="text-3xl font-bold text-black quicksand-container mt-1">
              <span>Order Tracking </span>
              <span className="quicksand-muted">#PM-98421</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1">Expected Delivery Today • Live Dispatch Map Simulator</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 text-emerald-800 px-4 py-2 rounded-full border border-emerald-200 text-xs font-extrabold flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live GPS Active ({etaMinutes} mins ETA)
            </div>
            <Link to="/catalog" className="text-xs font-bold text-black hover:underline">
              Back to Store
            </Link>
          </div>
        </div>

        {/* Main Grid: Interactive Map & Live Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Google Maps Simulation Container (8 Cols) */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-gray-200/60 shadow-lg space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2 text-xs font-bold text-navy">
                <span className="text-lg">🗺️</span>
                <span>Live Route Map (Google Maps API View)</span>
              </div>
              <span className="text-[11px] font-semibold text-gray-400">Map Scale: 1:5000 • Live Updates</span>
            </div>

            {/* Visual SVG Map Canvas with Route & Marker Animation */}
            <div className="relative w-full h-[420px] bg-[#E5E9F0] rounded-2xl overflow-hidden border border-gray-300/60 shadow-inner">
              {/* Map Road Grid Pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#A0AEC0" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                {/* Simulated Main Highway Road */}
                <path d="M 50 50 Q 200 150 400 200 T 700 350" fill="none" stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
                <path d="M 50 50 Q 200 150 400 200 T 700 350" fill="none" stroke="#F5A623" strokeWidth="6" strokeDasharray="10,10" strokeLinecap="round" />
              </svg>

              {/* Vendor Store Location Marker */}
              <div className="absolute left-[12%] top-[15%] flex flex-col items-center z-10">
                <div className="bg-black text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-lg border border-amber/50 flex items-center gap-1">
                  <span>🏪</span> Vendor Store (PawMart Central)
                </div>
                <div className="w-4 h-4 bg-black rounded-full border-2 border-white shadow-md mt-1 animate-ping"></div>
              </div>

              {/* Live Courier Moving Marker */}
              <div
                className="absolute z-20 transition-all duration-1000 ease-linear transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${driverLocation.x}%`, top: `${driverLocation.y}%` }}
              >
                <div className="relative flex flex-col items-center group cursor-pointer">
                  <div className="bg-[#046A38] text-white text-[11px] font-black px-3 py-1 rounded-full shadow-2xl border-2 border-white flex items-center gap-1.5 animate-bounce">
                    <span>🚚</span> Delivery Fleet (#DF-409)
                  </div>
                  <div className="w-5 h-5 bg-[#046A38] rounded-full border-2 border-white shadow-xl mt-1 flex items-center justify-center">
                    <span className="w-2 h-2 bg-amber rounded-full animate-ping"></span>
                  </div>
                </div>
              </div>

              {/* Customer Delivery Location Marker */}
              <div className="absolute right-[15%] bottom-[18%] flex flex-col items-center z-10">
                <div className="bg-navy text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-lg border border-white/40 flex items-center gap-1">
                  <span>🏡</span> Your Doorstep (Delivery Address)
                </div>
                <div className="w-4 h-4 bg-navy rounded-full border-2 border-white shadow-md mt-1"></div>
              </div>

              {/* Map UI Overlay Panel */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-gray-200/80 shadow-xl flex flex-wrap items-center justify-between gap-4 z-20">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                    alt="Courier Driver"
                    className="w-11 h-11 rounded-full object-cover border-2 border-amber shadow"
                  />
                  <div>
                    <h4 className="font-bold text-black text-sm">Marcus Vance (Fleet Partner)</h4>
                    <p className="text-xs text-gray-500">⭐ 4.98 • Vehicle: White Eco Van (NY-7892)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="tel:+18005550199"
                    className="bg-black hover:bg-gray-800 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors shadow flex items-center gap-1.5"
                  >
                    <span>📞</span> Call Driver
                  </a>
                  <button className="bg-amber hover:bg-amber-light text-black text-xs font-extrabold px-4 py-2 rounded-full transition-colors shadow">
                    Message
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Status & Order Details (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Timeline Stepper Card */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200/60 shadow-sm space-y-5">
              <h3 className="font-bold text-black text-lg pb-3 border-b border-gray-100">Live Progress Lifecycle</h3>
              <div className="space-y-4">
                {steps.map((st, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        st.active
                          ? "bg-amber text-black ring-4 ring-amber/20"
                          : st.completed
                          ? "bg-[#046A38] text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {st.completed && !st.active ? "✓" : i + 1}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${st.active ? "text-black text-sm font-black" : "text-gray-700"}`}>
                        {st.label}
                      </h4>
                      <p className="text-[11px] text-gray-400">{st.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Package Contents Summary */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200/60 shadow-sm space-y-4">
              <h3 className="font-bold text-black text-sm pb-2 border-b border-gray-100">Package Items (#PM-98421)</h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">🐶 Royal Canin Adult Breed Food (12kg)</span>
                  <span className="font-bold text-black">x1 ($64.99)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">🎾 Chew Toy & Ergonomic Harness</span>
                  <span className="font-bold text-black">x1 ($18.50)</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-sm font-extrabold text-black">
                  <span>Total Amount Paid:</span>
                  <span className="text-[#046A38]">$83.49</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
