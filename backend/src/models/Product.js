const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    name: { type: String, required: true, trim: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
    images: [String],
    petType: {
      type: String,
      enum: ["dog", "cat", "bird", "fish", "small_pet", "all"],
      default: "all",
    },
    // flexible attributes: food -> weight/flavour, accessories -> size/colour, etc.
    attributes: { type: mongoose.Schema.Types.Mixed, default: {} },
    brand: String,
    isActive: { type: Boolean, default: true },
    ratingAvg: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    isRecurringEligible: { type: Boolean, default: false }, // for smart auto-reorder
  },
  { timestamps: true }
);

productSchema.index({ name: "text", brand: "text", description: "text" });
productSchema.index({ category: 1, petType: 1, price: 1 });

module.exports = mongoose.model("Product", productSchema);
