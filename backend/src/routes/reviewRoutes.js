const express = require("express");
const router = express.Router();
const { createReview, getProductReviews } = require("../controllers/reviewController");
const { protect } = require("../middleware/auth");

router.get("/product/:productId", getProductReviews);
router.post("/", protect, createReview);

module.exports = router;
