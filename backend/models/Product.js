import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      required: [true, "Stock quantity is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    warrentyPeriod: {
      type: String,
      required: [true, "warrenty is required"],
      min: [0, "warrenty can't be negative"],
      default: 0,
    },
    rating: {
      type: Number,
      required: [true, "rating is required"],
      min: [1, "must be at least 1"],
      max: [5, "can not exceed 5"],
      default: 3,
    }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);