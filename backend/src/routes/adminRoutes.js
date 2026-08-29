const express = require("express");
const router = express.Router();
const { getSummary, listVendors, updateVendorStatus, listUsers, updateUser } = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("admin"));
router.get("/summary", getSummary);
router.get("/vendors", listVendors);
router.put("/vendors/:id", updateVendorStatus);
router.get("/users", listUsers);
router.put("/users/:id", updateUser);

module.exports = router;
