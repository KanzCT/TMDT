import AppError from "../utils/AppError.js";

// middlewares/validate.js
export const validate = (schema) => {
  return (req, res, next) => {
    //abortEarly quyết định việc dừng validate ngay khi gặp lỗi đầu tiên hay tiếp tục kiểm tra tất cả các field
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const messages = error.details.map((d) => d.message);
      return next(new AppError(messages.join(", "), 400));
    }

    next();
  };
};
