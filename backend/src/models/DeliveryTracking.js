const mongoose = require("mongoose");

const deliveryTrackingSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, unique: true },
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // role: delivery
    status: {
      type: String,
      enum: ["awaiting_pickup", "picked_up", "in_transit", "out_for_delivery", "delivered", "failed"],
      default: "awaiting_pickup",
    },
    currentLocation: {
      lat: Number,
      lng: Number,
    },
    history: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
        note: String,
      },
    ],
    estimatedDelivery: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("DeliveryTracking", deliveryTrackingSchema);
