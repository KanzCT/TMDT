// services/productService.js
import Product from "../models/Product.js";
import AppError from "../utils/AppError.js";
import cache from "../utils/cache.js";

// @desc    Get products with search, filter, pagination
// @route   GET /api/products
// @access  Public ---- đã cache
// export const getProductsService = async ({ page = 1, limit = 6, keyword, category, sort = "createdAt", order = "desc" }) => {

//   const cacheKey = `products:${page}:${limit}:${keyword || ""}:${category || ""}:${sort}:${order}`; // 1️⃣ kiểm tra cache 
//   const cachedData = cache.get(cacheKey); 
//   if (cachedData) return { ...cachedData, source: "cache" };

//   // 2️⃣ nếu không có cache, truy vấn database

//   const skip = (page - 1) * limit;

//   const keywordFilter = keyword
//     ? { name: { $regex: keyword, $options: "i" } }
//     : {};

//   const categoryFilter = category ? { category } : {};

//   const filter = { ...keywordFilter, ...categoryFilter };

//   const total = await Product.countDocuments(filter);

// // chuẩn hóa order: asc → 1, desc → -1 
// const sortOrder = order === "asc" ? 1 : -1;

//   const products = await Product.find(filter)
//     .limit(limit)
//     .skip(skip)
//     .sort({ [sort]: sortOrder });

//   const result = { 
//     products,
//     page,
//     pages: Math.ceil(total / limit),
//     total,
//     source: "database", }; 
  
//   // 3️⃣ lưu cache
//   cache.set(cacheKey, result);
  
//   return result;
// };


// @desc    Get products with search, filter, pagination
// @route   GET /api/products
// @access  Public
export const getProductsService = async ({ page = 1, limit = 6, keyword, category, sort = "createdAt", order = "desc" }) => {
  const skip = (page - 1) * limit;

  const keywordFilter = keyword
    ? { name: { $regex: keyword, $options: "i" } }
    : {};

  const categoryFilter = category ? { category } : {};

  const filter = { ...keywordFilter, ...categoryFilter };

  const total = await Product.countDocuments(filter);

// chuẩn hóa order: asc → 1, desc → -1 
const sortOrder = order === "asc" ? 1 : -1;

  const products = await Product.find(filter)
    .limit(limit)
    .skip(skip)
    .sort({ [sort]: sortOrder });

  return {
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
  };
};

// @desc    Get product by id
// @route   GET /api/products/:id
// @access  Public -------- đã cache
// export const getProductByIdService = async (id) => {
//   const cacheKey = `product:${id}`;
  
//   // kiểm tra cache
//   const cachedProduct = cache.get(cacheKey);
//   if (cachedProduct) return { product: cachedProduct, source: "cache" };
  
//   const product = await Product.findById(id).lean();
//   if (!product) throw new AppError("Sản phẩm không tồn tại", 404);
  
//   // lưu cache
//   cache.set(cacheKey, product);
  
//   return { product, source: "database" };
// };

// @desc    Get product by id
// @route   GET /api/products/:id
// @access  Public
export const getProductByIdService = async (id) => {
  const product = await Product.findById(id);
  if (!product) { throw new AppError("sản phẩm không tồn tại", 404); }
  return product;
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
export const createProductService = async (data) => {
  const product = new Product(data);
  if (!product) { throw new AppError("sản phẩm không tồn tại", 404); }
  return await product.save();
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProductService = async (id, data) => {
  const product = await Product.findById(id);
  if (!product) { throw new AppError("sản phẩm không tồn tại", 404); }
  
  Object.assign(product, data);
  return await product.save();
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProductService = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw new AppError("sản phẩm không tồn tại", 404);

  await product.deleteOne();
  return { message: "Sản phẩm đã được xóa" };
};

// @desc Get low stock products
// @route GET /api/products/low-stock
// @access Admin
export const getLowStockProductsService = async () => {
  const LOW_STOCK_LIMIT = 5; // có thể điều chỉnh ngưỡng này
  return Product.find({ stock: { $lte: LOW_STOCK_LIMIT } }).lean();
};
