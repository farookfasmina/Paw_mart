const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Vendor = require("../models/Vendor");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

// Generate 6-digit numeric OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// @desc  Register new user (customer or vendor) & Send Email OTP
// @route POST /api/auth/register
// @access Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, shopName } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email and password are required");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("An account with this email already exists");
  }

  const allowedSelfRoles = ["customer", "vendor"];
  const finalRole = allowedSelfRoles.includes(role) ? role : "customer";

  const otpCode = generateOTP();
  const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // Expires in 10 minutes

  const user = await User.create({
    name,
    email,
    password,
    role: finalRole,
    isVerified: false,
    otp: otpCode,
    otpExpires: otpExpires,
  });

  if (finalRole === "vendor") {
    if (!shopName) {
      res.status(400);
      throw new Error("Shop name is required for vendor registration");
    }
    await Vendor.create({ user: user._id, shopName });
  }

  // Deliver Email OTP
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; rounded: 12px;">
      <h2 style="color: #046A38; margin-bottom: 10px;">🐾 Welcome to PawMart!</h2>
      <p style="font-size: 14px; color: #333;">Hi <strong>${name}</strong>,</p>
      <p style="font-size: 14px; color: #555;">Thank you for registering on PawMart. Please use the following 6-digit Email OTP to verify your account:</p>
      <div style="background-color: #F5A623; color: #000; text-align: center; padding: 15px; font-size: 28px; font-weight: bold; letter-spacing: 5px; border-radius: 8px; margin: 20px 0;">
        ${otpCode}
      </div>
      <p style="font-size: 12px; color: #888;">This OTP is valid for 10 minutes. If you did not create an account, please ignore this email.</p>
    </div>
  `;

  try {
    await sendEmail({
      email: user.email,
      subject: `🐾 PawMart Email Verification Code: ${otpCode}`,
      text: `Your PawMart verification OTP code is ${otpCode}`,
      html: emailHtml,
    });
  } catch (err) {
    console.error("Email delivery warning:", err.message);
  }

  res.status(201).json({
    message: "Registration successful! Verification OTP delivered to your email.",
    email: user.email,
    requiresOtp: true,
    otpDemo: process.env.NODE_ENV !== "production" ? otpCode : undefined, // included in dev for convenience
  });
});

// @desc  Verify 6-Digit Email OTP
// @route POST /api/auth/verify-otp
// @access Public
const verifyOTP = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    res.status(400);
    throw new Error("Email and 6-digit OTP code are required");
  }

  const user = await User.findOne({ email }).select("+otp +otpExpires");
  if (!user) {
    res.status(404);
    throw new Error("User account not found");
  }

  if (user.isVerified) {
    return res.json({
      message: "Account is already verified!",
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  }

  if (user.otp !== otp) {
    res.status(400);
    throw new Error("Invalid OTP code. Please check your email and try again.");
  }

  if (user.otpExpires && new Date() > new Date(user.otpExpires)) {
    res.status(400);
    throw new Error("OTP code has expired. Please click Resend OTP.");
  }

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save();

  res.json({
    message: "Email verified successfully!",
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  });
});

// @desc  Resend Email OTP
// @route POST /api/auth/resend-otp
// @access Public
const resendOTP = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Email address is required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const newOtp = generateOTP();
  user.otp = newOtp;
  user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; rounded: 12px;">
      <h2 style="color: #046A38; margin-bottom: 10px;">🐾 New Verification Code</h2>
      <p style="font-size: 14px; color: #333;">Your new 6-digit Email OTP is:</p>
      <div style="background-color: #F5A623; color: #000; text-align: center; padding: 15px; font-size: 28px; font-weight: bold; letter-spacing: 5px; border-radius: 8px; margin: 20px 0;">
        ${newOtp}
      </div>
      <p style="font-size: 12px; color: #888;">Valid for 10 minutes.</p>
    </div>
  `;

  await sendEmail({
    email: user.email,
    subject: `🐾 New PawMart Email Verification Code: ${newOtp}`,
    text: `Your new PawMart verification OTP code is ${newOtp}`,
    html: emailHtml,
  });

  res.json({
    message: "New OTP code sent to your email!",
    otpDemo: process.env.NODE_ENV !== "production" ? newOtp : undefined,
  });
});

// @desc  Login user
// @route POST /api/auth/login
// @access Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
    token: generateToken(user._id),
  });
});

// @desc  Get logged-in user's profile
// @route GET /api/auth/me
// @access Private
const getMe = asyncHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = { registerUser, verifyOTP, resendOTP, loginUser, getMe };
