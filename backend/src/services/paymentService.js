import crypto from "crypto";
import axios from "axios";
import Order from "../models/Order.js";
import AppError from "../utils/AppError.js";

export const createMomoPaymentService = async (orderId) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  if (order.isPaid) {
    throw new AppError("Order đã được thanh toán", 400);
  }

  const requestId = `${order._id}_${Date.now()}`;
  const orderIdMomo = order._id.toString();
  const amount = order.totalPrice.toString();
  const orderInfo = "Thanh toán đơn hàng";
  const extraData = "";

  const rawSignature =
  "accessKey=" + process.env.MOMO_ACCESS_KEY +
  "&amount=" + amount +
  "&extraData=" + extraData +
  "&ipnUrl=" + process.env.MOMO_IPN_URL +
  "&orderId=" + orderIdMomo +
  "&orderInfo=" + orderInfo +
  "&partnerCode=" + process.env.MOMO_PARTNER_CODE +
  "&redirectUrl=" + process.env.MOMO_REDIRECT_URL +
  "&requestId=" + requestId +
  "&requestType=captureWallet";


  const signature = crypto
    .createHmac("sha256", process.env.MOMO_SECRET_KEY)
    .update(rawSignature)
    .digest("hex");

  // const response = await axios.post(process.env.MOMO_ENDPOINT, {
  
  const response = await axios.post(process.env.MOMO_ENDPOINT, {
    partnerCode: process.env.MOMO_PARTNER_CODE,
    accessKey: process.env.MOMO_ACCESS_KEY,
    requestId,
    amount,
    orderId: orderIdMomo,
    orderInfo,
    redirectUrl: process.env.MOMO_REDIRECT_URL,
    ipnUrl: process.env.MOMO_IPN_URL,
    extraData,
    requestType: "captureWallet",
    signature,
    lang: "vi",
  });

  return response.data;
};