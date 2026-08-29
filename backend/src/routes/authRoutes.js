const express = require("express");
const router = express.Router();
const { registerUser, verifyOTP, resendOTP, loginUser, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", registerUser);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

module.exports = router;
