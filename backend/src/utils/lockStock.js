import Product from "../models/Product.js";

// 🔒 Trừ stock an toàn (atomic)
export const lockStock = async (productId, quantity) => {
  const product = await Product.findOneAndUpdate(
    {
      _id: productId,
      stock: { $gte: quantity },
    },
    {
      $inc: { stock: -quantity },
    },
    { new: true }
  );

  return product;
};