const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, unique: true },
    method: {
      type: String,
      enum: ["card", "wallet", "cash_on_delivery"],
      required: true,
    },
    provider: { type: String, enum: ["stripe", "payhere", "none"], default: "none" },
    providerTransactionId: String,
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    paidAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
