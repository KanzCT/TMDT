import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    stock: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
    },
    reviews: [reviewSchema], // embed reviews
    numReviews: {
      type: Number,
      default: 0,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

productSchema.index({ stock: 1 }); // index để tối ưu tìm kiếm theo stock
productSchema.index({ averageRating: -1 }); // index để tối ưu sort theo đánh giá

const Product = mongoose.model("Product", productSchema);
export default Product;
