const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    petType: {
      type: String,
      enum: ["dog", "cat", "bird", "fish", "small_pet", "all"],
      default: "all",
    },
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);
