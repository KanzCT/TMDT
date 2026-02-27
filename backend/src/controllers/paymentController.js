import Order from "../models/Order.js";
import { createMomoPaymentService } from "../services/paymentService.js";
import crypto from "crypto";

// 🔹 Create MoMo payment
export const createMomoPayment = async (req, res, next) => {
  try {
    const result = await createMomoPaymentService(req.params.orderId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
//VERIFY & UPDATE ORDER 
export const momoIPN = async (req, res) => {
  const { resultCode, orderId, requestId, transId, message } = req.body;

  if (resultCode === 0) {
    const order = await Order.findById(orderId);

    // Chỉ cập nhật nếu đơn hàng tồn tại và chưa được thanh toán
    if (order && !order.isPaid) {
      order.isPaid = true;
      order.status = "paid";
      order.paidAt = new Date();
      order.paymentResult = {
        orderId,
        requestId,
        transId,
        message,
      };

      await order.save();
    }
  }

  res.status(200).json({ message: "IPN thành công" });
};