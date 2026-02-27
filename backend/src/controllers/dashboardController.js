// controllers/dashboardController.js
import { getDashboardStatistics } from "../services/dashboardService.js";

// @desc Dashboard statistics
// @route GET /api/dashboard
// @access Admin
export const getDashboardStats = async (req, res) => {
  try {
    const stats = await getDashboardStatistics();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
