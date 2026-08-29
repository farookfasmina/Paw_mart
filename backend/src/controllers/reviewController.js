const asyncHandler = require("express-async-handler");
const Review = require("../models/Review");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc  Create a review (must be a verified purchase)
// @route POST /api/reviews
// @access Private
const createReview = asyncHandler(async (req, res) => {
  const { productId, orderId, rating, comment } = req.body;

  const order = await Order.findOne({ _id: orderId, user: req.user._id, status: "delivered" });
  if (!order) {
    res.status(400);
    throw new Error("You can only review products from your own delivered orders");
  }

  const purchasedItem = order.items.find((i) => String(i.product) === String(productId));
  if (!purchasedItem) {
    res.status(400);
    throw new Error("This product was not part of that order");
  }

  const review = await Review.create({
    product: productId,
    user: req.user._id,
    order: orderId,
    rating,
    comment,
  });

  const productReviews = await Review.find({ product: productId });
  const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
  await Product.findByIdAndUpdate(productId, { ratingAvg: avg, ratingCount: productReviews.length });

  res.status(201).json(review);
});

// @desc  Get reviews for a product
// @route GET /api/reviews/product/:productId
// @access Public
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId }).populate("user", "name").sort({ createdAt: -1 });
  res.json(reviews);
});

module.exports = { createReview, getProductReviews };
