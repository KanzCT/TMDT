import Joi from "joi";

export const createProductSchema = Joi.object({
  name: Joi.string().min(3).required(),
  brand: Joi.string().min(2).required(),   // thêm brand để khớp với Mongoose
  price: Joi.number().positive().required(),
  category: Joi.string().required(),
  description: Joi.string().allow(""),
  stock: Joi.number().integer().min(0).required(), // đổi countInStock thành stock cho khớp
  image: Joi.string().allow("").optional()
});
