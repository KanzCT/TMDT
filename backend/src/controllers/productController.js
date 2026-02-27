// controllers/productController.js
import {
  getProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
  getLowStockProductsService,
} from "../services/productService.js";

// @desc Get products with search, filter, pagination
// @route GET /api/products
// @access Public
export const getProducts = async (req, res) => {
  try {
    const stats = await getProductsService({
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 6,
      keyword: req.query.keyword,
      category: req.query.category,
      sort: req.query.sort,
      order: req.query.order,
    });
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get product by id
// @route GET /api/products/:id
// @access Public
export const getProductById = async (req, res) => {
  try {
    const product = await getProductByIdService(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// @desc Create product
// @route POST /api/products
// @access Admin
export const createProduct = async (req, res) => {
  try {
    const createdProduct = await createProductService(req.body);
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Update product
// @route PUT /api/products/:id
// @access Admin
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await updateProductService(req.params.id, req.body);
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Delete product
// @route DELETE /api/products/:id
// @access Admin
export const deleteProduct = async (req, res) => {
  try {
    const result = await deleteProductService(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get low stock products
// @route GET /api/products/low-stock
// @access Admin
export const getLowStockProducts = async (req, res, next) => {
  try {
    const products = await getLowStockProductsService();
    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};