const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Vendor = require("../models/Vendor");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc  Platform analytics summary
// @route GET /api/admin/summary
// @access Private/Admin
const getSummary = asyncHandler(async (req, res) => {
  const [userCount, vendorCount, orderCount, revenueAgg] = await Promise.all([
    User.countDocuments({ role: "customer" }),
    Vendor.countDocuments({}),
    Order.countDocuments({}),
    Order.aggregate([{ $match: { status: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$total" } } }]),
  ]);

  res.json({
    totalUsers: userCount,
    totalVendors: vendorCount,
    totalOrders: orderCount,
    totalRevenue: revenueAgg[0]?.total || 0,
  });
});

// @desc  List vendors (with approval status)
// @route GET /api/admin/vendors
// @access Private/Admin
const listVendors = asyncHandler(async (req, res) => {
  const vendors = await Vendor.find({}).populate("user", "name email");
  res.json(vendors);
});

// @desc  Approve or suspend a vendor
// @route PUT /api/admin/vendors/:id
// @access Private/Admin
const updateVendorStatus = asyncHandler(async (req, res) => {
  const { isApproved } = req.body;
  const vendor = await Vendor.findByIdAndUpdate(req.params.id, { isApproved }, { new: true });
  if (!vendor) {
    res.status(404);
    throw new Error("Vendor not found");
  }
  res.json(vendor);
});

// @desc  List all users
// @route GET /api/admin/users
// @access Private/Admin
const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password");
  res.json(users);
});

// @desc  Update a user's role or active status
// @route PUT /api/admin/users/:id
// @access Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json(user);
});

module.exports = { getSummary, listVendors, updateVendorStatus, listUsers, updateUser };
