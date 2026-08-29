require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { User, Vendor, Category, Product, Cart, Order, Payment, DeliveryTracking, Review } = require("../models");

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log("Clearing old MongoDB collections...");

    await Promise.all([
      User.deleteMany({}),
      Vendor.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Cart.deleteMany({}),
      Order.deleteMany({}),
      Payment.deleteMany({}),
      DeliveryTracking.deleteMany({}),
      Review.deleteMany({}),
    ]);

    console.log("Seeding Categories...");
    const categories = await Category.insertMany([
      { name: "Dog Supplies & Food", petType: "dog" },
      { name: "Cat Care & Litter", petType: "cat" },
      { name: "Aquarium & Fish", petType: "fish" },
      { name: "Bird Nutrition", petType: "bird" },
      { name: "Small Pets & Rabbits", petType: "small_pet" },
    ]);

    console.log("Seeding Users & Vendors...");
    const adminUser = await User.create({
      name: "Platform Admin (Fasmina)",
      email: "admin@pawmart.com",
      password: "password123",
      role: "admin",
    });

    const vendorUser1 = await User.create({
      name: "Sarah (Pet Boutique Owner)",
      email: "vendor@pawmart.com",
      password: "password123",
      role: "vendor",
    });

    const vendorUser2 = await User.create({
      name: "David (AquaCare Supplies Owner)",
      email: "aquavendor@pawmart.com",
      password: "password123",
      role: "vendor",
    });

    const customerUser = await User.create({
      name: "John Miller (Pet Parent)",
      email: "customer@pawmart.com",
      password: "password123",
      role: "customer",
    });

    const vendorStore1 = await Vendor.create({
      shopName: "Paws & Whiskers Superstore",
      user: vendorUser1._id,
      rating: 4.9,
      status: "approved",
    });

    const vendorStore2 = await Vendor.create({
      shopName: "Aqua & Feather Care Hub",
      user: vendorUser2._id,
      rating: 4.8,
      status: "approved",
    });

    console.log("Seeding Production Products into MongoDB Atlas...");
    const products = await Product.insertMany([
      {
        name: "Royal Canin Adult Golden Retriever Dry Food (12kg)",
        description: "Tailored nutritional formula with high protein, omega-3 fatty acids, and joint support vitamins.",
        price: 64.99,
        vendor: vendorStore1._id,
        category: categories[0]._id,
        petType: "dog",
        images: ["/hero_pets_user.png"],
        stock: 45,
        ratingAvg: 4.9,
        ratingCount: 18,
        brand: "Royal Canin",
        isRecurringEligible: true,
      },
      {
        name: "Ergonomic Padded No-Pull Dog Harness",
        description: "Breathable mesh chest plate with dual leash attachment points for safety and control.",
        price: 24.50,
        vendor: vendorStore1._id,
        category: categories[0]._id,
        petType: "dog",
        images: ["/hero_pets_user.png"],
        stock: 35,
        ratingAvg: 4.8,
        ratingCount: 14,
        brand: "PawGrip",
      },
      {
        name: "Catit Flower Fountain & Dual Replacement Filters",
        description: "Triple-action water fountain encouraging hydration for indoor cats with silent motor.",
        price: 29.99,
        vendor: vendorStore1._id,
        category: categories[1]._id,
        petType: "cat",
        images: ["/hero_pets_user.png"],
        stock: 30,
        ratingAvg: 4.8,
        ratingCount: 12,
        brand: "Catit",
        isRecurringEligible: true,
      },
      {
        name: "Purina ONE Grain-Free Indoor Advantage Wet Cat Food (24 Pack)",
        description: "Real salmon and turkey pate crafted without grains or artificial preservatives.",
        price: 36.80,
        vendor: vendorStore1._id,
        category: categories[1]._id,
        petType: "cat",
        images: ["/hero_pets_user.png"],
        stock: 50,
        ratingAvg: 4.9,
        ratingCount: 22,
        brand: "Purina ONE",
        isRecurringEligible: true,
      },
      {
        name: "TetraMin Tropical Flakes Aquarium Fish Food (200g)",
        description: "BioActive formula for clean water and bright fish coloration.",
        price: 14.50,
        vendor: vendorStore2._id,
        category: categories[2]._id,
        petType: "fish",
        images: ["/hero_pets_user.png"],
        stock: 60,
        ratingAvg: 4.7,
        ratingCount: 9,
        brand: "Tetra",
      },
      {
        name: "Fluval Submersible Glass Aquarium Heater 100W",
        description: "Precision temperature control thermostat for tropical freshwater & marine aquariums.",
        price: 28.90,
        vendor: vendorStore2._id,
        category: categories[2]._id,
        petType: "fish",
        images: ["/hero_pets_user.png"],
        stock: 20,
        ratingAvg: 4.8,
        ratingCount: 11,
        brand: "Fluval",
      },
      {
        name: "Kaytee Forti-Diet Pro Health Parakeet & Cockatiel Food",
        description: "Fortified seed blend rich in natural antioxidants for feathers and beak health.",
        price: 18.99,
        vendor: vendorStore2._id,
        category: categories[3]._id,
        petType: "bird",
        images: ["/hero_pets_user.png"],
        stock: 25,
        ratingAvg: 4.9,
        ratingCount: 15,
        brand: "Kaytee",
      },
      {
        name: "Oxbow Timothy Hay Small Animal Food (40 oz)",
        description: "High-fiber hand-sorted grass hay essential for digestion in rabbits, guinea pigs, and chinchillas.",
        price: 16.25,
        vendor: vendorStore2._id,
        category: categories[4]._id,
        petType: "small_pet",
        images: ["/hero_pets_user.png"],
        stock: 40,
        ratingAvg: 4.9,
        ratingCount: 19,
        brand: "Oxbow",
        isRecurringEligible: true,
      },
    ]);

    console.log("Seeding Order, Payment & Delivery Tracking...");
    const order = await Order.create({
      user: customerUser._id,
      items: [
        {
          product: products[0]._id,
          vendor: vendorStore1._id,
          name: products[0].name,
          qty: 1,
          price: products[0].price,
        },
      ],
      shippingAddress: {
        line1: "742 Evergreen Terrace",
        city: "New York",
        postalCode: "10001",
        country: "USA",
      },
      total: 64.99,
      status: "processing",
    });

    const payment = await Payment.create({
      order: order._id,
      method: "card",
      status: "paid",
      providerTransactionId: "TXN-98421890",
      amount: 64.99,
    });

    const tracking = await DeliveryTracking.create({
      order: order._id,
      status: "in_transit",
      currentLocation: { lat: 40.7128, lng: -74.0060 },
    });

    order.payment = payment._id;
    order.deliveryTracking = tracking._id;
    await order.save();

    await Review.create({
      product: products[0]._id,
      user: customerUser._id,
      order: order._id,
      rating: 5,
      comment: "Excellent high-protein food! My Golden Retriever loves it.",
    });

    console.log("MongoDB Atlas Cloud Database populated with 10 real collections!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDatabase();
