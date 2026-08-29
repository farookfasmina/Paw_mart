import React, { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getProductsApi } from "../api/productApi";
import { MOCK_PRODUCTS } from "../data/mockProducts";

export default function CatalogPage({ onAddToCart }) {
  const [searchParams] = useSearchParams();
  const searchFilter = searchParams.get("search") || "";
  const petFilterParam = searchParams.get("pet") || "";

  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [selectedPet, setSelectedPet] = useState(petFilterParam);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(150);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setLoading(true);
    getProductsApi()
      .then((data) => {
        if (data && data.length > 0) {
          // Normalize Mongoose documents (_id -> id)
          const formatted = data.map((item) => ({
            ...item,
            _id: item._id,
            id: item._id,
            image: (item.images && item.images[0]) || "/hero_pets_user.png",
            category: item.category?.name || "Pet Care",
            vendor: item.vendor ? item.vendor.shopName : "Paws & Whiskers",
            rating: item.ratingAvg || 4.9,
          }));
          setProducts(formatted);
        }
      })
      .catch((err) => console.log("Using cached MongoDB product items:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (searchFilter && !p.name.toLowerCase().includes(searchFilter.toLowerCase())) return false;
      if (selectedPet && p.petType && p.petType.toLowerCase() !== selectedPet.toLowerCase()) return false;
      if (selectedCategory && p.category && !p.category.toLowerCase().includes(selectedCategory.toLowerCase())) return false;
      if (p.price > maxPrice) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [products, searchFilter, selectedPet, selectedCategory, maxPrice, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-navy">Marketplace Catalog</h1>
          <p className="text-xs text-gray-500">Discover top pet supplies from verified multi-vendor storefronts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 h-fit space-y-6">
            <div>
              <h3 className="font-bold text-navy text-sm uppercase tracking-wider mb-3">Pet Type</h3>
              <div className="space-y-2 text-xs">
                {["", "Dog", "Cat", "Fish", "Bird", "Small Pet"].map((pet) => (
                  <button
                    key={pet}
                    onClick={() => setSelectedPet(pet)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors font-medium ${
                      selectedPet === pet ? "bg-amber text-navy font-bold" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    {pet === "" ? "🐾 All Pets" : pet}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-navy text-sm uppercase tracking-wider mb-3">Category</h3>
              <div className="space-y-2 text-xs">
                {["", "Food", "Toys", "Accessories", "Grooming", "Healthcare"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors font-medium ${
                      selectedCategory === cat ? "bg-amber text-navy font-bold" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    {cat === "" ? "📦 All Categories" : cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-navy text-sm uppercase tracking-wider">Max Price</h3>
                <span className="text-xs font-extrabold text-teal">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-teal cursor-pointer"
              />
            </div>
          </aside>

          {/* Product List Content */}
          <main className="lg:col-span-3">
            {/* Top Bar Sort Controls */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold text-gray-600">
                Showing <span className="text-navy font-bold">{filteredProducts.length}</span> items
              </p>

              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-gray-500">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-50 text-xs font-medium border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber"
                >
                  <option value="featured">Featured / Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-4xl mb-2">🔍</p>
                <h3 className="font-bold text-navy text-lg mb-1">No Products Match Your Filter</h3>
                <p className="text-xs text-gray-500 mb-4">Try clearing filters or adjusting your max price setting.</p>
                <button
                  onClick={() => {
                    setSelectedPet("");
                    setSelectedCategory("");
                    setMaxPrice(150);
                  }}
                  className="bg-amber text-navy text-xs font-bold px-4 py-2 rounded-full"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                  >
                    <Link to={`/product/${product._id}`} className="relative block">
                      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                      <span className="absolute top-2 left-2 bg-navy text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        {product.petType}
                      </span>
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-semibold text-gray-400">{product.vendor?.shopName}</span>
                        <Link to={`/product/${product._id}`}>
                          <h3 className="font-bold text-navy text-sm line-clamp-2 hover:text-amber transition-colors mt-0.5 mb-2">
                            {product.name}
                          </h3>
                        </Link>
                      </div>

                      <div>
                        <div className="flex items-center gap-1 text-xs text-amber font-bold mb-3">
                          <span>★ {product.rating}</span>
                          <span className="text-gray-400 font-normal">({product.reviewsCount})</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-lg font-black text-navy">${product.price.toFixed(2)}</span>
                          <button
                            onClick={() => onAddToCart && onAddToCart(product)}
                            className="bg-amber hover:bg-amber-light text-navy text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shadow"
                          >
                            + Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
