const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, getOrderById, updateOrderStatus } = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect);
router.post("/", placeOrder);
router.get("/my", getMyOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", authorize("admin", "vendor"), updateOrderStatus);

module.exports = router;
