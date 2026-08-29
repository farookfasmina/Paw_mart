import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ProposalArchitecturePage() {
  const [activeTab, setActiveTab] = useState("erd");

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#101A30] via-[#1B2A4A] to-[#046A38] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Official Project Proposal Presentation
              </span>
              <span className="text-xs text-gray-300">Date: 23 July 2026</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold quicksand-container">
              <span>PawMart E-Commerce </span>
              <span className="text-amber">Platform Architecture & ERD</span>
            </h1>
            <p className="text-xs text-gray-300 mt-2 max-w-xl">
              Cloud-Hosted Multi-Vendor Pet Products Marketplace • Database Plan • System Architecture & Timeline
            </p>
          </div>
          <Link to="/" className="bg-white text-black hover:bg-amber text-xs font-black px-6 py-3 rounded-full transition-all shadow-md">
            ← Return to Store Front
          </Link>
        </div>

        {/* Group Member Credits Badge Card */}
        <div className="bg-white p-6 rounded-3xl border border-gray-200/60 shadow-sm space-y-3">
          <h3 className="font-bold text-black text-sm uppercase tracking-wider text-amber">Project Proposal Team Members</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold">
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/60">
              <p className="font-extrabold text-navy">F.F. Fasmina</p>
              <p className="text-[11px] text-gray-500">ITBIN-2211-0116 • Auth & Payments</p>
            </div>
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/60">
              <p className="font-extrabold text-navy">S.F. Saheela</p>
              <p className="text-[11px] text-gray-500">ITBIN-2211-0116 • Catalog & Search</p>
            </div>
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/60">
              <p className="font-extrabold text-navy">S.M. Sukry</p>
              <p className="text-[11px] text-gray-500">ITBIN-2211-0297 • Cart & Orders</p>
            </div>
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/60">
              <p className="font-extrabold text-navy">M.S. Labeeba</p>
              <p className="text-[11px] text-gray-500">ITBIN-2211-0215 • Admin & Analytics</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
          {[
            { id: "erd", label: "🗄️ MongoDB Database ERD Schema" },
            { id: "architecture", label: "🏗️ System Architecture & Services" },
            { id: "timeline", label: "📅 10-Week Development Timeline" },
            { id: "smart", label: "🚀 Smart AI Features & Tech Stack" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full font-bold text-xs transition-all ${
                activeTab === tab.id
                  ? "bg-black text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: MONGODB ERD SCHEMA EXPLORER */}
        {activeTab === "erd" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/60 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-black quicksand-container">MongoDB NoSQL Collection Schemas (10 Collections)</h2>
              <p className="text-xs text-gray-500">Flexible document-based schema optimized for multi-vendor pet product specifications.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
              {[
                { name: "Users", pk: "userId", fields: ["name", "email", "role (Customer/Vendor/Admin)", "passwordHash", "createdAt"] },
                { name: "Vendors", pk: "vendorId", fields: ["shopName", "rating", "ownerUserId", "commissionRate", "status"] },
                { name: "Products", pk: "productId", fields: ["name", "price", "vendorId (FK)", "categoryId (FK)", "attributes", "stock"] },
                { name: "Categories", pk: "categoryId", fields: ["name", "petType (Dog/Cat/Fish/Bird)", "slug"] },
                { name: "Cart", pk: "cartId", fields: ["userId (FK)", "items[{ productId, qty }]", "updatedAt"] },
                { name: "Orders", pk: "orderId", fields: ["userId (FK)", "status", "totalAmount", "shippingAddress", "createdAt"] },
                { name: "OrderItems", pk: "orderItemId", fields: ["orderId (FK)", "productId (FK)", "qty", "price"] },
                { name: "Payments", pk: "paymentId", fields: ["orderId (FK)", "method (Stripe/PayHere/COD)", "status", "transactionRef"] },
                { name: "DeliveryTracking", pk: "trackingId", fields: ["orderId (FK)", "status", "currentGpsLocation", "courierId"] },
                { name: "Reviews", pk: "reviewId", fields: ["productId (FK)", "userId (FK)", "rating (1-5)", "comment", "verified"] },
              ].map((col, idx) => (
                <div key={idx} className="bg-gray-50 p-5 rounded-2xl border border-gray-200/80 space-y-2">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="font-extrabold text-navy text-sm">📦 Collection: {col.name}</span>
                    <span className="text-[10px] bg-amber/30 text-amber-900 font-black px-2 py-0.5 rounded">PK: {col.pk}</span>
                  </div>
                  <ul className="space-y-1 text-gray-600 font-mono text-[11px]">
                    {col.fields.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SYSTEM ARCHITECTURE & SERVICES */}
        {activeTab === "architecture" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/60 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-black quicksand-container">Cloud-Hosted Microservices Architecture</h2>
              <p className="text-xs text-gray-500">React Client → API Gateway → Node.js Services → MongoDB Atlas / Redis Cache / AWS S3</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="bg-navy text-white p-5 rounded-2xl space-y-2">
                <span className="text-[10px] font-bold text-amber uppercase">Layer 1: Client</span>
                <h3 className="font-extrabold text-base">React.js Web Client</h3>
                <p className="text-gray-300">Responsive PWA views, Redux Toolkit state, Axios REST client.</p>
              </div>
              <div className="bg-[#046A38] text-white p-5 rounded-2xl space-y-2">
                <span className="text-[10px] font-bold text-emerald-200 uppercase">Layer 2: Gateway</span>
                <h3 className="font-extrabold text-base">API Gateway & Load Balancer</h3>
                <p className="text-emerald-100">JWT Authentication, rate limiting, request routing.</p>
              </div>
              <div className="bg-black text-white p-5 rounded-2xl space-y-2">
                <span className="text-[10px] font-bold text-amber uppercase">Layer 3: Microservices</span>
                <h3 className="font-extrabold text-base">Express Node.js Services</h3>
                <p className="text-gray-300">Auth, Product, Order, Payment, Notification, AI Recommendation.</p>
              </div>
              <div className="bg-amber text-navy p-5 rounded-2xl space-y-2">
                <span className="text-[10px] font-bold text-navy-dark uppercase">Layer 4: Data Layer</span>
                <h3 className="font-extrabold text-base">MongoDB & Redis</h3>
                <p className="text-navy-dark font-medium">NoSQL MongoDB Atlas, Redis session cache, AWS S3 buckets.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: 10-WEEK DEVELOPMENT TIMELINE */}
        {activeTab === "timeline" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/60 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-black quicksand-container">Proposed 10-Week Implementation Schedule</h2>
              <p className="text-xs text-gray-500">Phased delivery timeline ending with AWS/Render cloud deployment.</p>
            </div>

            <div className="space-y-3">
              {[
                { week: "Week 1–2", phase: "Requirements & Database Design", details: "Scope finalization, wireframes, MongoDB collections schema", status: "Completed" },
                { week: "Week 3–4", phase: "Core Modules", details: "JWT Authentication, Product catalog CRUD, species filters", status: "Completed" },
                { week: "Week 5–6", phase: "Cart, Orders & Payments", details: "Checkout flow, Stripe/PayHere payment gateway integration", status: "Completed" },
                { week: "Week 7", phase: "Delivery Tracking & Admin Dashboard", details: "Live Google Maps GPS tracking simulator + Admin portal", status: "Completed" },
                { week: "Week 8", phase: "Smart Features & Innovations", details: "Vet-Chat consultation, Smart Auto-Reorder, AI Recommendations", status: "Completed" },
                { week: "Week 9–10", phase: "Integration Testing & Cloud Deployment", details: "End-to-end verification, Render/AWS production deployment", status: "In Progress" },
              ].map((w, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl border border-gray-200 bg-gray-50/50 gap-2">
                  <div>
                    <span className="text-xs font-black text-amber uppercase">{w.week}</span>
                    <h3 className="font-bold text-black text-sm">{w.phase}</h3>
                    <p className="text-xs text-gray-500">{w.details}</p>
                  </div>
                  <span className="bg-[#046A38] text-white text-[11px] font-extrabold px-3 py-1 rounded-full shrink-0">
                    {w.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SMART FEATURES & TECH STACK */}
        {activeTab === "smart" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/60 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-black quicksand-container">Additional Smart Innovations</h2>
              <p className="text-xs text-gray-500">Features extending standard e-commerce functionality for pet owners.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <span className="text-2xl mb-2 block">🤖</span>
                <h3 className="font-bold text-black text-sm mb-1">AI Species Recommendations</h3>
                <p className="text-gray-500 leading-relaxed">Tailors feed and supplement suggestions based on pet breed, species, and recorded allergies.</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <span className="text-2xl mb-2 block">🔄</span>
                <h3 className="font-bold text-black text-sm mb-1">Smart Auto-Reorder Engine</h3>
                <p className="text-gray-500 leading-relaxed">Automatically reorders food and litter at set intervals with a 10% discount.</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <span className="text-2xl mb-2 block">🩺</span>
                <h3 className="font-bold text-black text-sm mb-1">Vet-Chat Consultation</h3>
                <p className="text-gray-500 leading-relaxed">Direct pre-purchase advice with licensed veterinarians for health and nutrition products.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
