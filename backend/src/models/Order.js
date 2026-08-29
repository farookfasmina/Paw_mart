const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    name: { type: String, required: true }, // snapshot at purchase time
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema], // embedded OrderItems (per ERD: Order 1:M OrderItem)
    shippingAddress: {
      line1: String,
      city: String,
      postalCode: String,
      country: String,
    },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    payment: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },
    deliveryTracking: { type: mongoose.Schema.Types.ObjectId, ref: "DeliveryTracking" },
    isRecurring: { type: Boolean, default: false }, // smart auto-reorder flag
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
