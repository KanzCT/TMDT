// controllers/orderController.js
import {
  createOrderService,
  getUserOrdersService,
  getAllOrdersService,
  updateOrderStatusService,
  cancelOrderService,
} from "../services/orderService.js";

// @desc Create order
// @route POST /api/orders
// @access User
export const createOrder = async (req, res) => {
  try {
    const order = await createOrderService(req.user._id, req.body.orderItems);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Get user orders
// @route GET /api/orders/my
// @access User
export const getMyOrders = async (req, res) => {
  const orders = await getUserOrdersService(req.user._id);
  res.json(orders);
};

// @desc Get all orders
// @route GET /api/orders
// @access Admin
export const getAllOrders = async (req, res) => {
  const orders = await getAllOrdersService();
  res.json(orders);
};

// @desc Update order status
// @route PUT /api/orders/:id/status
// @access Admin
export const updateOrderStatus = async (req, res) => {
  try {
    const updatedOrder = await updateOrderStatusService(
      req.params.id,
      req.body.status
    );
    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ❌ HỦY ĐƠN HÀNG (USER)
export const cancelOrder = async (req, res, next) => {
  try {
    const order = await cancelOrderService(req.params.id);
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};