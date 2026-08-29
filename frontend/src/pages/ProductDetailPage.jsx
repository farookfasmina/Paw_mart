import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductByIdApi } from "../api/productApi";
import { MOCK_PRODUCTS } from "../data/mockProducts";

export default function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(
    () => MOCK_PRODUCTS.find((p) => p._id === id || p.id === id) || MOCK_PRODUCTS[0]
  );
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    if (id) {
      getProductByIdApi(id)
        .then((data) => {
          if (data) {
            setProduct({
              ...data,
              _id: data._id,
              image: (data.images && data.images[0]) || "/hero_pets_user.png",
              vendor: data.vendor ? data.vendor : { shopName: "Paws & Whiskers Superstore" },
              rating: data.ratingAvg || 4.9,
              reviewsCount: data.ratingCount || 12,
            });
          }
        })
        .catch((err) => console.log("Using cached product fallback:", err));
    }
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-200 p-6 sm:p-10">
        <div className="mb-6 text-xs text-gray-400">
          <Link to="/" className="hover:underline">Home</Link> &gt;{" "}
          <Link to="/catalog" className="hover:underline">Catalog</Link> &gt;{" "}
          <span className="text-navy font-semibold">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 h-96 flex items-center justify-center">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Product Specs & CTA */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-amber text-navy text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                  {product.petType}
                </span>
                <span className="text-xs text-gray-400 font-semibold">Store: {product.vendor?.shopName}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-navy leading-tight">{product.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-amber font-bold text-sm">★ {product.rating}</span>
                <span className="text-xs text-gray-500">({product.reviewsCount} customer reviews)</span>
              </div>
            </div>

            <div className="border-t border-b border-gray-100 py-4">
              <span className="text-3xl font-black text-navy">${product.price.toFixed(2)}</span>
              <p className="text-xs text-teal font-bold mt-1">In Stock ({product.stock} units available)</p>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

            {/* Attributes */}
            {product.attributes && (
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2">Product Specifications</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(product.attributes).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-gray-400 capitalize">{k}: </span>
                      <span className="font-semibold text-navy">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stepper + Add to Cart */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 text-navy font-bold hover:bg-gray-200 transition-colors"
                >
                  -
                </button>
                <span className="px-4 text-sm font-bold text-navy">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-3 py-2 text-navy font-bold hover:bg-gray-200 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => onAddToCart && onAddToCart(product, qty)}
                className="flex-1 bg-amber hover:bg-amber-light text-navy font-bold py-3 px-6 rounded-xl shadow-md transition-colors text-sm text-center"
              >
                Add {qty} to Cart 🛒
              </button>
            </div>
          </div>
        </div>

        {/* Tabs: Description / Reviews */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="flex gap-6 border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 font-bold text-sm transition-colors border-b-2 ${
                activeTab === "description" ? "border-amber text-navy" : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              Detailed Overview
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-3 font-bold text-sm transition-colors border-b-2 ${
                activeTab === "reviews" ? "border-amber text-navy" : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              Customer Reviews ({product.reviewsCount})
            </button>
          </div>

          {activeTab === "description" ? (
            <div className="space-y-4 text-xs text-gray-600 leading-relaxed max-w-3xl">
              <p>
                PawMart verifies all vendor listings to guarantee authentic ingredients, durable pet-safe materials, and freshness for all dietary products.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>100% Quality Inspected by Verified Vendors</li>
                <li>Hassle-free 30-day exchange policy</li>
                <li>Shipped directly via fast local delivery fleet</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-4 max-w-2xl">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-navy text-xs">Sarah M. (Verified Buyer)</span>
                  <span className="text-amber text-xs">★★★★★</span>
                </div>
                <p className="text-xs text-gray-600">My pet absolutely loves this! Delivery was fast and packaging was pristine.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
