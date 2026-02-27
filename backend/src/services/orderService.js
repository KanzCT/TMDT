// services/orderService.js
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import AppError from "../utils/AppError.js";
import { lockStock } from "../utils/lockStock.js";

// @desc Create order
// @route POST /api/orders
// @access User
export const createOrderService = async (userId, orderItems) => {
  if (!orderItems || orderItems.length === 0) {
    throw new AppError("Không có sản phẩm nào trong đơn hàng", 400);
  }

  let totalPrice = 0;
  const orderItemsSnapshot = [];

  for (const item of orderItems) {

    // 🔒 trừ stock an toàn
    const product = await lockStock(item.product, item.qty);

    if (!product || product.stock < item.qty) {
      throw new AppError(`Sản phẩm ${product?.name || "unknown"} không đủ số lượng`, 400);
    }

    // snapshot dữ liệu sản phẩm
    orderItemsSnapshot.push({
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: item.qty,
    });

    totalPrice += product.price * item.qty;
  }

  const order = await Order.create({
    user: userId,
    orderItems: orderItemsSnapshot,
    totalPrice,
  });

  return order;
};


// @desc Get user orders
// @route GET /api/orders/my
// @access User
export const getUserOrdersService = async (userId) => {
  return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

// @desc Get all orders
// @route GET /api/orders
// @access Admin
export const getAllOrdersService = async () => {
  return await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
};

// @desc Update order status
// @route PUT /api/orders/:id/status
// @access Admin
export const updateOrderStatusService = async (orderId, status) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new AppError("Không tìm thấy đơn hàng", 404);
  }

  order.status = status;
  return await order.save();
};

// @desc Cancel order
// @route POST /api/orders/:id/cancel
// @access User
export const cancelOrderService = async (orderId) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new AppError("Không tìm thấy đơn hàng", 404);
  }

  if (order.status === "cancelled") {
    throw new AppError("Đơn hàng đã bị hủy", 400);
  }

  if (order.status !== "pending") {
    throw new AppError(
      "Chỉ có thể hủy đơn hàng khi đang chờ xử lý",
      400
    );
  }

  // ♻️ hoàn stock
  console.log("ORDER ITEMS:", order.orderItems);
  for (const item of order.orderItems) {
    if (typeof item.qty !== "number") {
      throw new AppError(
        `OrderItem thiếu qty: ${item.product}`,
        500
      );
    }

    await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.qty },
      });
  }

  order.status = "cancelled";
  await order.save();

  return order;
};