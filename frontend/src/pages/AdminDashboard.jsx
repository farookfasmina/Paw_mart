import React, { useState } from "react";

export default function AdminDashboard() {
  const [vendors, setVendors] = useState([
    { id: "v1", shopName: "NutriPaw Official", owner: "John Smith", status: "approved", rating: 4.9, date: "2026-01-12" },
    { id: "v2", shopName: "PurrfectPlay Store", owner: "Emily Davis", status: "approved", rating: 4.8, date: "2026-02-05" },
    { id: "v3", shopName: "Paws & Whiskers Co.", owner: "Michael Brown", status: "pending", rating: 0.0, date: "2026-08-28" },
  ]);

  const toggleVendorStatus = (id) => {
    setVendors(
      vendors.map((v) => {
        if (v.id === id) {
          return { ...v, status: v.status === "approved" ? "suspended" : "approved" };
        }
        return v;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-navy text-white p-6 rounded-3xl shadow-md">
          <span className="text-xs font-bold text-amber uppercase tracking-wider">System Administration Control</span>
          <h1 className="text-3xl font-black text-white">PawMart Admin Panel 🛡️</h1>
          <p className="text-xs text-gray-300">Oversee vendors, users, platform commissions, and global system health</p>
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Total Platform Revenue</span>
            <p className="text-3xl font-black text-navy mt-1">$128,490</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Verified Stores</span>
            <p className="text-3xl font-black text-teal mt-1">48</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Registered Users</span>
            <p className="text-3xl font-black text-navy mt-1">12,450</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Pending Vendor Approvals</span>
            <p className="text-3xl font-black text-amber mt-1">
              {vendors.filter((v) => v.status === "pending").length}
            </p>
          </div>
        </div>

        {/* Manage Vendors */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-black text-navy mb-4">Vendor Application & Status Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="bg-gray-50 text-gray-400 uppercase font-bold border-b border-gray-100">
                <tr>
                  <th className="py-3 px-4">Store Name</th>
                  <th className="py-3 px-4">Owner</th>
                  <th className="py-3 px-4">Date Joined</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {vendors.map((v) => (
                  <tr key={v.id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-bold text-navy">{v.shopName}</td>
                    <td className="py-3 px-4">{v.owner}</td>
                    <td className="py-3 px-4">{v.date}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          v.status === "approved"
                            ? "bg-teal/10 text-teal"
                            : v.status === "pending"
                            ? "bg-amber/20 text-amber-dark"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => toggleVendorStatus(v.id)}
                        className="bg-navy hover:bg-navy-light text-white text-[11px] font-bold px-3 py-1 rounded-lg transition-colors"
                      >
                        {v.status === "approved" ? "Suspend" : "Approve Store"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
