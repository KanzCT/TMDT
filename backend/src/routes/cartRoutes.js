// routes/cartRoutes.js
import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { addToCart, getCart, removeFromCart, updateCartItem } from "../controllers/cartController.js";

const router = express.Router();

router.post("/", authenticate, addToCart);
router.get("/", authenticate, getCart);
router.put("/:productId", authenticate, updateCartItem);
router.delete("/:productId", authenticate, removeFromCart);


export default router;
