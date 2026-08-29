import React, { useState } from "react";
import { MOCK_PRODUCTS } from "../data/mockProducts";

export default function VendorDashboard() {
  const [products, setProducts] = useState(MOCK_PRODUCTS.slice(0, 3));
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProd, setNewProd] = useState({ name: "", price: "", category: "Food", petType: "Dog", stock: "10" });

  const handleAddProduct = (e) => {
    e.preventDefault();
    const item = {
      _id: `prod-${Date.now()}`,
      name: newProd.name,
      price: parseFloat(newProd.price) || 29.99,
      category: newProd.category,
      petType: newProd.petType,
      stock: parseInt(newProd.stock) || 10,
      rating: 5.0,
      reviewsCount: 0,
      vendor: { shopName: "NutriPaw Official" },
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&auto=format&fit=crop&q=80",
      description: "Vendor added product."
    };
    setProducts([item, ...products]);
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center bg-white p-6 rounded-3xl border border-gray-200 shadow-sm gap-4">
          <div>
            <span className="text-xs font-bold text-teal uppercase tracking-wider">Vendor Storefront Portal</span>
            <h1 className="text-3xl font-black text-navy">NutriPaw Official Store</h1>
            <p className="text-xs text-gray-500">Status: <span className="text-teal font-bold">● Active & Admin Verified</span></p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-amber hover:bg-amber-light text-navy font-black text-xs px-5 py-3 rounded-full shadow transition-colors"
          >
            + Add New Product
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Total Store Sales</span>
            <p className="text-3xl font-black text-navy mt-1">$4,850.00</p>
            <span className="text-[10px] text-teal font-bold">↑ +14% vs last month</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Pending Orders</span>
            <p className="text-3xl font-black text-amber mt-1">12</p>
            <span className="text-[10px] text-amber font-bold">Requires Dispatch</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Active Products</span>
            <p className="text-3xl font-black text-navy mt-1">{products.length}</p>
            <span className="text-[10px] text-gray-500 font-medium">In Catalog</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-gray-400 text-xs font-bold uppercase">Store Rating</span>
            <p className="text-3xl font-black text-navy mt-1">4.9 ★</p>
            <span className="text-[10px] text-teal font-bold">Top Vendor Badge</span>
          </div>
        </div>

        {/* Product Management Table */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden p-6">
          <h2 className="text-lg font-black text-navy mb-4">Your Managed Listings</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="bg-gray-50 text-gray-400 uppercase font-bold border-b border-gray-100">
                <tr>
                  <th className="py-3 px-4">Item</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Pet Type</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {products.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg" />
                      <span className="font-bold text-navy">{item.name}</span>
                    </td>
                    <td className="py-3 px-4">{item.category}</td>
                    <td className="py-3 px-4">{item.petType}</td>
                    <td className="py-3 px-4 font-bold text-navy">${item.price.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded font-bold ${item.stock < 20 ? "bg-red-50 text-red-600" : "bg-teal/10 text-teal"}`}>
                        {item.stock} in stock
                      </span>
                    </td>
                    <td className="py-3 px-4 text-amber font-bold">★ {item.rating}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button className="text-navy hover:underline font-bold">Edit</button>
                      <button onClick={() => setProducts(products.filter(p => p._id !== item._id))} className="text-coral hover:underline font-bold">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for Adding Product */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4">
              <h3 className="text-lg font-black text-navy">Add Store Listing</h3>
              <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-500 font-bold mb-1">Product Title</label>
                  <input
                    type="text"
                    required
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    className="w-full bg-gray-50 border p-2 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">Price ($)</label>
                    <input
                      type="number"
                      required
                      value={newProd.price}
                      onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                      className="w-full bg-gray-50 border p-2 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">Stock Qty</label>
                    <input
                      type="number"
                      required
                      value={newProd.stock}
                      onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })}
                      className="w-full bg-gray-50 border p-2 rounded-lg"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">Category</label>
                    <select
                      value={newProd.category}
                      onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                      className="w-full bg-gray-50 border p-2 rounded-lg"
                    >
                      <option value="Food">Food</option>
                      <option value="Toys">Toys</option>
                      <option value="Grooming">Grooming</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">Pet Type</label>
                    <select
                      value={newProd.petType}
                      onChange={(e) => setNewProd({ ...newProd, petType: e.target.value })}
                      className="w-full bg-gray-50 border p-2 rounded-lg"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Fish">Fish</option>
                      <option value="Bird">Bird</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="w-1/2 bg-gray-200 text-gray-700 py-2 rounded-lg font-bold"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="w-1/2 bg-amber text-navy py-2 rounded-lg font-bold">
                    Save Listing
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
