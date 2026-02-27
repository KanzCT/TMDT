// services/dashboardService.js
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

//
export const getDashboardStatistics = async () => {
  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();
  const totalUsers = await User.countDocuments();

  const totalRevenue = await Order.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: null, total: { $sum: "$totalPrice" } } },
  ]);

  return {
    totalOrders,
    totalProducts,
    totalUsers,
    totalRevenue: totalRevenue[0]?.total || 0,
  };
};
