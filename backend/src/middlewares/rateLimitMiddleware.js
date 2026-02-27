import rateLimit from "express-rate-limit";

// giới hạn request cho toàn app
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 100, // tối đa 100 request / IP / 15 phút
  message: {
    message: "Quá nhiều request, vui lòng thử lại sau",
  },
});

// limiter cho auth (nghiêm hơn)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // chỉ 10 lần login / 15 phút
  message: {
    message: "Bạn đăng nhập quá nhiều lần, thử lại sau",
  },
});