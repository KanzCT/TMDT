import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
} from "../controllers/productController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { createProductSchema } from "../validations/productValidation.js";
import { validate } from "../middlewares/validateMiddleware.js";
 import { addReview } from "../controllers/reviewController.js";


const router = express.Router();

// public
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/:id/reviews", authenticate, addReview);

// admin
router.post("/", authenticate, authorize("admin"), validate(createProductSchema), createProduct);
router.put("/:id", authenticate, authorize("admin"), updateProduct);
router.delete("/:id", authenticate, authorize("admin"), deleteProduct);
router.get("/low-stock", authenticate, authorize("admin"), getLowStockProducts);

export default router;

