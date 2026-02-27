// controllers/authController.js
import { registerUser, loginUser } from "../services/authService.js";

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({ message: "Đăng ký thành công", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { token, user } = await loginUser(req.body);
    res.json({ message: "Đăng nhập thành công", token, user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
