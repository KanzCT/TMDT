// services/reviewService.js
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import AppError from "../utils/AppError.js";

export const addReviewService = async (productId, user, { rating, comment }) => {
  const product = await Product.findById(productId);
  if (!product) throw new AppError("Không tìm thấy sản phẩm", 404);

  // Kiểm tra user đã mua và hoàn thành order chứa productId
  const order = await Order.findOne({
    user: user._id,
    status: "completed",
    "orderItems.product": productId,
  });
  if (!order) throw new AppError("Bạn chưa đủ điều kiện để review sản phẩm này", 403);

  // Kiểm tra đã review chưa
  const alreadyReviewed = product.reviews.find(r => r.user.toString() === user._id.toString());
  if (alreadyReviewed) throw new AppError("Bạn đã review sản phẩm này rồi", 400);

  // Thêm review (lấy name từ req.user)
  product.reviews.push({
    user: user._id,
    name: user.name,
    rating,
    comment,
  });

  product.numReviews = product.reviews.length;
  product.averageRating =
    product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.numReviews;

  await product.save();
  return product;
};
