const asyncHandler = require("express-async-handler");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Payment = require("../models/Payment");
const DeliveryTracking = require("../models/DeliveryTracking");
const Product = require("../models/Product");
const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");

// @desc  Place an order from the user's current cart & Send Brevo Confirmation Email
// @route POST /api/orders
// @access Private
const placeOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error("Cart is empty");
  }

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    vendor: item.product.vendor,
    name: item.product.name,
    qty: item.quantity,
    price: item.product.price,
  }));

  const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    total,
    status: "pending",
  });

  const payment = await Payment.create({
    order: order._id,
    method: paymentMethod || "cash_on_delivery",
    amount: total,
    status: paymentMethod === "cash_on_delivery" ? "pending" : "paid",
  });

  const tracking = await DeliveryTracking.create({
    order: order._id,
    status: "awaiting_pickup",
    history: [{ status: "awaiting_pickup", note: "Order placed" }],
  });

  order.payment = payment._id;
  order.deliveryTracking = tracking._id;
  await order.save();

  // Decrement stock
  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
  }

  // Clear user cart
  cart.items = [];
  await cart.save();

  // Send Brevo Order Confirmation Email to Customer
  const user = await User.findById(req.user._id);
  const userEmail = user ? user.email : req.user.email;
  const userName = user ? user.name : "Valued Customer";

  const itemsHtml = orderItems
    .map(
      (item) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">x${item.qty}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">$${(item.price * item.qty).toFixed(2)}</td>
    </tr>`
    )
    .join("");

  const emailSubject = `📦 PawMart Order Confirmation #${order._id.toString().substring(18)}`;
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #e0e0e0; border-radius: 16px; background-color: #ffffff;">
      <div style="text-align: center; padding-bottom: 15px; border-bottom: 2px solid #F5A623;">
        <h1 style="color: #046A38; margin: 0; font-size: 24px;">🐾 PawMart Order Confirmed!</h1>
        <p style="color: #666; font-size: 13px; margin-top: 5px;">Thank you for shopping on PawMart Multi-Vendor Marketplace</p>
      </div>

      <div style="padding: 20px 0;">
        <p style="font-size: 14px; color: #333;">Hi <strong>${userName}</strong>,</p>
        <p style="font-size: 14px; color: #555; leading-height: 1.5;">
          Your order <strong>#${order._id}</strong> has been received and dispatched to our vendor storefront partners.
        </p>

        <div style="background-color: #F8F9FA; padding: 15px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #101A30; font-size: 15px;">Order Summary</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; color: #333;">
            <thead>
              <tr style="background-color: #EAEAEA;">
                <th style="padding: 8px; text-align: left;">Item</th>
                <th style="padding: 8px; text-align: center;">Qty</th>
                <th style="padding: 8px; text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div style="text-align: right; margin-top: 15px; font-size: 16px; font-weight: bold; color: #046A38;">
            Total Paid: $${total.toFixed(2)}
          </div>
        </div>

        <div style="background-color: #EBF8F2; border-left: 4px solid #046A38; padding: 12px 15px; border-radius: 4px; margin-bottom: 20px;">
          <p style="margin: 0; font-size: 13px; color: #046A38; font-weight: bold;">
            🚚 Delivery Tracking: Live GPS active
          </p>
          <p style="margin: 5px 0 0 0; font-size: 12px; color: #555;">
            You can live track your doorstep courier on our interactive map.
          </p>
        </div>

        <div style="text-align: center; margin-top: 25px;">
          <a href="${process.env.CLIENT_URL || "http://localhost:5173"}/order-tracking" 
             style="background-color: #F5A623; color: #000; text-decoration: none; padding: 12px 25px; border-radius: 30px; font-weight: bold; font-size: 13px; inline-block: true;">
            Track Order Live on Google Maps →
          </a>
        </div>
      </div>

      <div style="border-t: 1px solid #eee; pt: 15px; text-align: center; font-size: 11px; color: #999;">
        PawMart Multi-Vendor Marketplace • 23 July 2026 Cloud Release
      </div>
    </div>
  `;

  try {
    await sendEmail({
      email: userEmail,
      subject: emailSubject,
      text: `Your PawMart Order #${order._id} for $${total.toFixed(2)} has been confirmed!`,
      html: emailHtml,
    });
    console.log(`✉️ Brevo Order Confirmation Email dispatched to ${userEmail} for Order #${order._id}`);
  } catch (err) {
    console.error("Order Email dispatch warning:", err.message);
  }

  res.status(201).json(order);
});

// @desc  Get logged-in user's own orders
// @route GET /api/orders/my
// @access Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("deliveryTracking").populate("payment").sort({ createdAt: -1 });
  res.json(orders);
});

// @desc  Get single order by id
// @route GET /api/orders/:id
// @access Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("deliveryTracking").populate("payment").populate("user", "name email");

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  const isOwner = String(order.user._id) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin" && req.user.role !== "vendor") {
    res.status(403);
    throw new Error("Not authorized to view this order");
  }

  res.json(order);
});

// @desc  Update order status (admin/vendor)
// @route PUT /api/orders/:id/status
// @access Private/Admin|Vendor
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.status = status;
  await order.save();
  res.json(order);
});

module.exports = { placeOrder, getMyOrders, getOrderById, updateOrderStatus };
