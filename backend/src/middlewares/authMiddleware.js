import jwt from "jsonwebtoken";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";

// kiểm tra đã đăng nhập chưa
export const authenticate = async (req, res, next) => {
  try {
    
    const authHeader = req.headers.authorization;

    // Kiểm tra token có tồn tại và đúng định dạng Bearer không
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Không có token, không được phép truy cập", 401));
    }

    // Lấy token từ header
    const token = authHeader.split(" ")[1];
    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password"); 
    if (!user) { 
      return next(new AppError("Người dùng không tồn tại", 401)); 
    }

    req.user = user; 
    next();
  } catch (error) {
    next(new AppError("Token không hợp lệ", 401));
  }
};
