import Product from "../models/Product.js";
import cache from "../utils/cache.js";

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);

  // ❌ xóa cache cũ
  cache.del("products");

  res.status(201).json(product);
};

//INVALIDATE CACHE (RẤT QUAN TRỌNG)
// 👉 Khi Admin CRUD product → cache cũ phải xóa
// nếu Không xóa → FE thấy data cũ → BUG NGHIÊM TRỌNG 