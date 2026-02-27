// controllers/cartController.js
import { updateCartItemService } from "../services/cartService.js";
import { removeFromCartService } from "../services/cartService.js";
import { getCartService } from "../services/cartService.js";
import { addToCartService } from "../services/cartService.js";

export const addToCart = async (req, res, next) => {
  try {
    const cart = await addToCartService(
      req.user._id,
      req.body.productId,
      req.body.quantity
    );
    res.status(200).json({
      message: "Đã thêm vào giỏ hàng",
      cart,
    });
  } catch (err) {
    next(err);
  }
};

export const getCart = async (req, res, next) => {
  try {
    const { items, totalPrice } = await getCartService(req.user._id);
    res.status(200).json({
      cart: items,
      totalPrice,
    });
  } catch (err) {
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const cart = await updateCartItemService(
      req.user._id,
      req.params.productId,
      req.body.quantity
    );

    res.status(200).json({
      message: "Cập nhật giỏ hàng thành công",
      cart,
    });
  } catch (err) {
    next(err);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const cart = await removeFromCartService(req.user._id, req.params.productId);

    res.status(200).json({
      message: "Đã xóa sản phẩm khỏi giỏ",
      cart,
    });
  } catch (err) {
    next(err);
  }
};


