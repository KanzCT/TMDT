import express from "express";
import {
  createMomoPayment,
  momoIPN,
} from "../controllers/paymentController.js";
import { authenticate } from "../middlewares/authMiddleware.js";


const router = express.Router();

router.post("/momo/:orderId", authenticate, createMomoPayment);
router.post("/momo/ipn", authenticate, momoIPN);

export default router;