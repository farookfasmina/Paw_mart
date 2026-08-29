const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");
const Vendor = require("../models/Vendor");

// @desc  List products with filters (pet type, category, price, brand, search)
// @route GET /api/products
// @access Public
const getProducts = asyncHandler(async (req, res) => {
  const { petType, category, minPrice, maxPrice, brand, search, sort, page = 1, limit = 12 } = req.query;

  const query = { isActive: true };
  if (petType) query.petType = petType;
  if (category) query.category = category;
  if (brand) query.brand = brand;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  if (search) query.$text = { $search: search };

  let sortOption = { createdAt: -1 };
  if (sort === "price_asc") sortOption = { price: 1 };
  if (sort === "price_desc") sortOption = { price: -1 };
  if (sort === "rating") sortOption = { ratingAvg: -1 };

  const skip = (Number(page) - 1) * Number(limit);

  const [products, total] = await Promise.all([
    Product.find(query).populate("vendor", "shopName rating").populate("category", "name").sort(sortOption).skip(skip).limit(Number(limit)),
    Product.countDocuments(query),
  ]);

  res.json({ products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

// @desc  Get single product
// @route GET /api/products/:id
// @access Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("vendor", "shopName rating logoUrl").populate("category", "name");
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

// @desc  Create product (vendor only)
// @route POST /api/products
// @access Private/Vendor
const createProduct = asyncHandler(async (req, res) => {
  const vendor = await Vendor.findOne({ user: req.user._id });
  if (!vendor) {
    res.status(400);
    throw new Error("No vendor profile found for this user");
  }

  const product = await Product.create({ ...req.body, vendor: vendor._id });
  res.status(201).json(product);
});

// @desc  Update product (owning vendor or admin only)
// @route PUT /api/products/:id
// @access Private/Vendor|Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  if (req.user.role !== "admin") {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor || String(product.vendor) !== String(vendor._id)) {
      res.status(403);
      throw new Error("Not authorized to edit this product");
    }
  }

  Object.assign(product, req.body);
  await product.save();
  res.json(product);
});

// @desc  Delete product (owning vendor or admin only)
// @route DELETE /api/products/:id
// @access Private/Vendor|Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  if (req.user.role !== "admin") {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor || String(product.vendor) !== String(vendor._id)) {
      res.status(403);
      throw new Error("Not authorized to delete this product");
    }
  }

  await product.deleteOne();
  res.json({ message: "Product removed" });
});

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
