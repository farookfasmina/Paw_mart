import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MOCK_PRODUCTS } from "../data/mockProducts";
import { getProductsApi } from "../api/productApi";

const PET_CAROUSEL = [
  { id: 1, title: "Pet Cutouts Layer 1", image: "/hero_pets_user.png" },
  { id: 2, title: "Pet Cutouts Layer 2", image: "/hero_pets_user.png" },
  { id: 3, title: "Pet Cutouts Layer 3", image: "/hero_pets_user.png" },
  { id: 4, title: "Pet Cutouts Layer 4", image: "/hero_pets_user.png" },
  { id: 5, title: "Pet Cutouts Layer 5", image: "/hero_pets_user.png" },
];

const STAKEHOLDER_ROLES = [
  {
    id: "01",
    title: "Customer / \nPet Parent",
    desc: "Browse multi-vendor catalogs, compare prices, live track orders, and leave verified reviews.",
    image: "/stakeholder_customer.jpg",
    badge: "🐶 Customer"
  },
  {
    id: "02",
    title: "Store \nVendors",
    desc: "Manage storefronts, track inventory, set dynamic pricing, and monitor daily revenue KPIs.",
    image: "/stakeholder_vendor.jpg",
    badge: "🏪 Vendor Store"
  },
  {
    id: "03",
    title: "Delivery \nFleet",
    desc: "Receive dispatch orders, update status step-by-step (Picked Up → In Transit → Delivered).",
    image: "/stakeholder_delivery.jpg",
    badge: "🚚 Fleet Express"
  },
  {
    id: "04",
    title: "Platform \nAdmin",
    desc: "Approve vendor listings, manage system permissions, monitor security and global analytics.",
    image: "/stakeholder_admin.jpg",
    badge: "🛡️ Admin Console"
  },
];

export default function LandingPage({ onAddToCart }) {
  const [featuredProducts, setFeaturedProducts] = useState(MOCK_PRODUCTS.slice(0, 4));
  const [activePetIndex, setActivePetIndex] = useState(0);
  const [activeRoleIndex, setActiveRoleIndex] = useState(1);

  useEffect(() => {
    getProductsApi()
      .then((data) => {
        if (data && data.length > 0) {
          const formatted = data.map((item) => ({
            ...item,
            _id: item._id,
            image: (item.images && item.images[0]) || "/hero_pets_user.png",
            vendor: item.vendor ? item.vendor.shopName : "Paws & Whiskers Superstore",
            rating: item.ratingAvg || 4.9,
          }));
          setFeaturedProducts(formatted.slice(0, 4));
        }
      })
      .catch((err) => console.log("Using cached MongoDB product items on landing page:", err));
  }, []);

  // Unstoppable Continuous 3.0s 3D Sliding Loop (Never Stops)
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePetIndex((prev) => (prev + 1) % PET_CAROUSEL.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans overflow-x-hidden">
      {/* HERO SECTION WITH GRAND SPACIOUS LAYOUT & QUICKSAND TYPOGRAPHY */}
      <section className="relative w-full bg-[#FAFAFA] py-14 lg:py-20 px-4 sm:px-6 lg:pl-12 lg:pr-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Column: Hero Text Content - Balanced Sweet Spot Proportions */}
          <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-0">
            <div>
              <span className="text-[#F5A623] font-bold text-sm sm:text-base tracking-wide mb-2.5 block cursor-default">
                Pet Shop & Marketplace
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black quicksand-container leading-[114.56%]">
                <span>A pet store with </span>
                <br className="hidden sm:inline" />
                <span className="quicksand-muted">everything you need</span>
              </h1>
            </div>

            <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg font-medium">
              Sociis blandit et pellentesque aliquet at quisque tortor lacinia nullam. Mattis aenean scelerisque dui libero. Premium food, toys, health care & accessories.
            </p>

            {/* Two Fully Rounded Pill Action Buttons without Emojis */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center bg-black hover:bg-[#F5A623] hover:text-black text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-2xl transition-all text-base tracking-wide"
              >
                Shop Now
              </Link>
              <Link
                to="/register?role=vendor"
                className="inline-flex items-center justify-center bg-[#F5A623] hover:bg-amber-400 text-black font-bold px-8 py-3.5 rounded-full shadow transition-all text-base tracking-wide"
              >
                Sell on PawMart
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Continuous Automatic Pet Carousel & Card Swipe Plane */}
          <div className="lg:col-span-7 relative flex justify-center items-center">
            <div
              className="relative w-full aspect-[4/3] max-w-2xl rounded-[44px] bg-gradient-to-br from-[#FFC15E] via-[#F5A623] to-[#E76F51] shadow-2xl p-6 sm:p-8 flex items-end justify-center border-4 border-white cursor-pointer overflow-visible"
            >
              
              {/* Layer 1: Vector Paw Print Pattern Background */}
              <div className="absolute inset-0 opacity-20 pointer-events-none rounded-[40px] overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 300" fill="#FFFFFF">
                  <circle cx="50" cy="60" r="14" /> <circle cx="32" cy="36" r="6" /> <circle cx="50" cy="28" r="6" /> <circle cx="68" cy="36" r="6" />
                  <circle cx="350" cy="50" r="16" /> <circle cx="330" cy="24" r="7" /> <circle cx="350" cy="14" r="7" /> <circle cx="370" cy="24" r="7" />
                  <circle cx="340" cy="230" r="14" /> <circle cx="322" cy="206" r="6" /> <circle cx="340" cy="198" r="6" /> <circle cx="358" cy="206" r="6" />
                  <circle cx="60" cy="240" r="12" /> <circle cx="44" cy="220" r="5" /> <circle cx="60" cy="212" r="5" /> <circle cx="76" cy="220" r="5" />
                </svg>
              </div>

              {/* Layer 2: 3D Card Swipe Plane Array (Unstoppable Smooth Animation) */}
              <div className="relative w-full h-full flex items-end justify-center">
                {PET_CAROUSEL.map((pet, index) => {
                  const total = PET_CAROUSEL.length;
                  let offset = (index - activePetIndex + total) % total;
                  if (offset > total / 2) offset -= total;

                  const isCenter = offset === 0;
                  const isRight = offset === 1;
                  const isLeft = offset === -1;

                  let transformClasses = "opacity-0 scale-75 pointer-events-none z-0";
                  if (isCenter) {
                    transformClasses = "z-30 scale-110 sm:scale-125 translate-x-0 translate-y-4 sm:translate-y-8 opacity-100 drop-shadow-2xl";
                  } else if (isRight) {
                    transformClasses = "z-10 scale-75 sm:scale-80 translate-x-36 sm:translate-x-52 lg:translate-x-64 translate-y-6 opacity-50 filter brightness-75";
                  } else if (isLeft) {
                    transformClasses = "z-10 scale-75 sm:scale-80 -translate-x-36 sm:-translate-x-52 lg:-translate-x-64 translate-y-6 opacity-50 filter brightness-75";
                  }

                  return (
                    <div
                      key={pet.id}
                      onClick={() => setActivePetIndex(index)}
                      className={`absolute bottom-0 inset-x-0 mx-auto flex justify-center transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] transform origin-bottom ${transformClasses}`}
                    >
                      <img
                        src={pet.image}
                        alt={pet.title}
                        className="w-full h-auto max-h-[460px] sm:max-h-[540px] object-contain drop-shadow-2xl rounded-2xl"
                      />
                    </div>
                  );
                })}
              </div>


            </div>
          </div>
        </div>
      </section>

      {/* Role Explainer Section - Balanced Gap Spacing */}
      <section className="bg-white py-14 lg:py-18 my-4 lg:my-6 px-4 sm:px-6 lg:pl-8 lg:pr-4 border-y border-gray-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Column 1: Dynamic Numbered Cards Grid on Left */}
          <div className="lg:col-span-8 lg:order-first grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {STAKEHOLDER_ROLES.map((role, idx) => {
              const isActive = activeRoleIndex === idx;
              return (
                <div
                  key={role.id}
                  onMouseEnter={() => setActiveRoleIndex(idx)}
                  className={`p-6 rounded-2xl flex flex-col justify-between h-80 transition-all duration-500 cursor-pointer relative overflow-hidden group shadow-sm ${
                    isActive ? "text-white shadow-2xl scale-105 z-10" : "bg-[#F4F4F4] text-black border border-gray-200/50 hover:border-amber/50"
                  }`}
                >
                  {/* Background Pet Image Fill Rising Smoothly From Bottom */}
                  <div className={`absolute inset-0 z-0 transition-all duration-700 ease-out origin-bottom ${
                    isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
                  }`}>
                    <img
                      src={role.image}
                      alt={role.title}
                      className="absolute inset-0 w-full h-full object-cover origin-bottom scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/25"></div>
                  </div>

                  {/* Card Content Layer */}
                  {isActive ? (
                    <>
                      <div className="relative z-10 flex justify-between items-start pt-1">
                        <h3 className="font-bold text-white text-lg sm:text-xl leading-tight whitespace-pre-line drop-shadow-md">
                          {role.title}
                        </h3>
                        <span className="text-4xl sm:text-5xl font-black text-amber drop-shadow-md">
                          {role.id}
                        </span>
                      </div>

                      <div className="relative z-10 pb-1">
                        <p className="text-xs text-gray-200 leading-relaxed font-medium drop-shadow-sm">
                          {role.desc}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-5xl font-extrabold text-gray-300 select-none">
                          {role.id}
                        </span>
                        <img
                          src={role.image}
                          alt={role.title}
                          className="w-11 h-11 rounded-xl object-cover border-2 border-white shadow-sm group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-black text-base sm:text-lg mb-1 leading-snug whitespace-pre-line">
                          {role.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                          {role.desc}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Column 2: Stacked Yellow/Orange Headline on the FULLY RIGHT SIDE */}
          <div className="lg:col-span-4 lg:order-last -mr-1 sm:-mr-3 lg:-mr-6 text-right">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5A623] leading-[1.08] tracking-tight quicksand-container text-right">
              Built <br />
              For Every <br />
              Pet <br />
              Stakeholder
            </h2>
          </div>
        </div>
      </section>

      {/* Category Quick Links - Section 3 Vibe Match */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-[#F5A623] uppercase tracking-wider">Explore By Breed & Species</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-black mt-1 quicksand-container">
              <span>Shop by </span>
              <span className="quicksand-muted">Pet Category</span>
            </h2>
          </div>
          <Link to="/catalog" className="text-xs font-bold text-black hover:text-[#F5A623] transition-colors underline underline-offset-4 decoration-amber">
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {[
            { title: "Dog Care", icon: "🐕", pet: "Dog", bg: "bg-[#F4F4F4] hover:bg-black hover:text-white" },
            { title: "Cat Supplies", icon: "🐈", pet: "Cat", bg: "bg-[#F4F4F4] hover:bg-black hover:text-white" },
            { title: "Aquarium & Fish", icon: "🐠", pet: "Fish", bg: "bg-[#F4F4F4] hover:bg-black hover:text-white" },
            { title: "Bird Food", icon: "🦜", pet: "Bird", bg: "bg-[#F4F4F4] hover:bg-black hover:text-white" },
            { title: "Small Pets", icon: "🐹", pet: "Small Pet", bg: "bg-[#F4F4F4] hover:bg-black hover:text-white" },
          ].map((cat, i) => (
            <Link
              key={i}
              to={`/catalog?pet=${cat.pet}`}
              className={`${cat.bg} p-6 rounded-3xl text-center hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-2xl border border-gray-200/50 block group`}
            >
              <div className="text-4xl sm:text-5xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <p className="font-bold text-sm tracking-tight">{cat.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Grid - Section 4 Vibe Match */}
      <section className="py-16 bg-white border-t border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-[#F5A623] uppercase tracking-wider">Top Rated Selections</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mt-1 quicksand-container">
                <span>Featured Marketplace </span>
                <span className="quicksand-muted">Products</span>
              </h2>
            </div>
            <Link to="/catalog" className="bg-black hover:bg-gray-800 text-white text-xs font-bold px-6 py-3 rounded-full transition-all shadow-md hover:scale-105">
              Explore Full Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product._id} className="bg-white rounded-3xl border border-gray-200/60 overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group">
                <div className="relative overflow-hidden bg-gray-50 h-52">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-black/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
                    {product.petType}
                  </span>
                  <span className="absolute top-3 right-3 bg-[#F5A623] text-black text-[10px] font-extrabold px-3 py-1 rounded-full shadow">
                    ★ {product.rating}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-gray-400 mb-1">{product.vendor?.shopName}</p>
                    <h3 className="font-bold text-black text-base line-clamp-2 mb-2 group-hover:text-[#F5A623] transition-colors">{product.name}</h3>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                      <span className="text-xl font-black text-black">${product.price.toFixed(2)}</span>
                      <button
                        onClick={() => onAddToCart && onAddToCart(product)}
                        className="bg-[#F5A623] hover:bg-amber-400 text-black text-xs font-bold px-4 py-2 rounded-full transition-all shadow hover:scale-105 cursor-pointer"
                      >
                        + Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elevated CTA Banner with Real Person & Dog Background Photo */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="relative text-white p-10 sm:p-14 lg:p-16 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 group">
          {/* Real Person with Dog Photo Background Image (Local Generated Asset) */}
          <img
            src="/person_with_dog_cta.jpg"
            alt="Person with Dog"
            className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-1000 origin-center"
          />

          {/* Subtle Soft Overlay so Person & Dog Image is Bright and Vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent z-0"></div>

          <div className="max-w-2xl text-center lg:text-left z-10 relative">
            <span className="text-xs font-bold text-amber uppercase tracking-widest bg-black/40 backdrop-blur-md px-3.5 py-1 rounded-full border border-amber/30 inline-block mb-2">
              🐾 PawMart Marketplace
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 leading-tight quicksand-container drop-shadow-md">
              <span>Everything your pets need, </span><br className="hidden sm:inline" />
              <span className="text-amber">delivered with care.</span>
            </h2>
            <p className="text-sm text-gray-200 mt-4 leading-relaxed max-w-xl font-medium drop-shadow">
              Join thousands of pet parents, store vendors, and delivery fleets working together on PawMart.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 z-10 relative">
            <Link
              to="/catalog"
              className="bg-amber hover:bg-amber-light text-black font-extrabold text-sm px-8 py-3.5 rounded-full transition-all shadow-2xl hover:scale-105 cursor-pointer"
            >
              Shop Now
            </Link>
            <Link
              to="/signup?role=vendor"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm px-8 py-3.5 rounded-full backdrop-blur-md border border-white/30 transition-all hover:scale-105 cursor-pointer"
            >
              Become a Seller
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
