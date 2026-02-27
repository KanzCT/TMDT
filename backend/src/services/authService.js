// services/authService.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

// @desc Register user
// @route POST /api/auth/register
export const registerUser = async ({ name, email, password, role }) => {
    
    // check email tồn tại
  const userExists = await User.findOne({ email });
  if (userExists) throw new AppError("Email đã tồn tại", 400);

    // hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  
    // tạo user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

// @desc Login user
// @route POST /api/auth/login
export const loginUser = async ({ email, password }) => {
    
    // tìm user
  const user = await User.findOne({ email });
  if (!user) throw new AppError("Email hoặc mật khẩu không đúng", 401);
    // so sánh password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Email hoặc mật khẩu không đúng", 401);
  
    // tạo token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
