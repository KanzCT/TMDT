// services/cartService.js
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import AppError from "../utils/AppError.js";

export const addToCartService = async (userId, productId, quantity) => {

  // Kiểm tra sản phẩm có tồn tại không
  const product = await Product.findById(productId);
  if (!product) throw new AppError("Không tìm thấy sản phẩm", 404);

  // Tìm giỏ hàng của user, nếu chưa có thì tạo mới
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }

  // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  // Nếu đã có, cộng dồn số lượng, nếu chưa có thì thêm mới
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity || 1;
  } else {
    cart.items.push({
      product: productId,
      quantity: quantity || 1,
    });
  }

  await cart.save();
  return cart;
};

export const getCartService = async (userId) => {

    // Lấy giỏ hàng của user và populate thông tin sản phẩm
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "name price image"
  );

  if (!cart) throw new AppError("Giỏ hàng trống", 404);

  let totalPrice = 0;
  cart.items.forEach((item) => {
    totalPrice += item.product.price * item.quantity;
  });

  return { items: cart.items, totalPrice };
};

export const updateCartItemService = async (userId, productId, quantity) => {
    // Kiểm tra sản phẩm có tồn tại không
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new AppError("Giỏ hàng trống", 404);

    // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  // Nếu không có sản phẩm trong giỏ hàng thì báo lỗi
  if (itemIndex === -1) {
    throw new AppError("Sản phẩm không có trong giỏ", 404);
  }

  if (quantity <= 0) {
    // nếu quantity <= 0 → xóa item
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );
  } else {
    cart.items[itemIndex].quantity = quantity;
  }

  await cart.save();
  return cart;
};

export const removeFromCartService = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new AppError("Giỏ hàng trống", 404);

  // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (itemIndex === -1) {
    throw new AppError("Sản phẩm không có trong giỏ", 404);
  }

  // Xóa item khỏi giỏ hàng
  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  return cart;
};
