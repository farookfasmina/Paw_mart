import React, { useState } from "react";

export default function DeliveryDashboard() {
  const [deliveries, setDeliveries] = useState([
    { id: "PM-8891", customer: "Sarah Miller", address: "742 Evergreen Terrace, NY", status: "Picked Up" },
    { id: "PM-8892", customer: "David Clark", address: "100 Broadway Ave, NY", status: "In Transit" },
    { id: "PM-8893", customer: "Elena Rostova", address: "55 Park Ave, NY", status: "Awaiting Pickup" },
  ]);

  const updateStatus = (id, newStatus) => {
    setDeliveries(deliveries.map((d) => (d.id === id ? { ...d, status: newStatus } : d)));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-navy text-white p-6 rounded-3xl shadow-sm">
          <span className="text-xs font-bold text-teal uppercase tracking-wider">Fleet Runner Portal</span>
          <h1 className="text-2xl font-black">Delivery Partner Dashboard 🚚</h1>
          <p className="text-xs text-gray-300">Live order tracking and dispatch status updates</p>
        </div>

        <div className="space-y-4">
          {deliveries.map((d) => (
            <div key={d.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-amber uppercase">Order #{d.id}</span>
                  <h3 className="font-bold text-navy text-base">{d.customer}</h3>
                  <p className="text-xs text-gray-500">📍 {d.address}</p>
                </div>
                <span className="bg-navy-light text-white text-xs font-bold px-3 py-1 rounded-full">
                  Status: {d.status}
                </span>
              </div>

              {/* Status Stepper */}
              <div className="flex flex-wrap gap-2 text-xs pt-2">
                {["Awaiting Pickup", "Picked Up", "In Transit", "Out for Delivery", "Delivered"].map((st) => (
                  <button
                    key={st}
                    onClick={() => updateStatus(d.id, st)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                      d.status === st ? "bg-amber text-navy" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
