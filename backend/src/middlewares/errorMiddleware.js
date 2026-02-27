export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
// ẩn chi tiết lỗi ở production
  if (process.env.NODE_ENV === "production") {
    res.status(status).json({
      success: false,
      message: err.message || "Lỗi server",
    });
  } else {
    res.status(status).json({
      success: false,
      message: err.message,
      stack: err.stack, // chỉ hiện ở dev
    });
  }

};