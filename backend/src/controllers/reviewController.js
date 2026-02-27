// controllers/reviewController.js
import { addReviewService } from "../services/reviewService.js";

export const addReview = async (req, res, next) => {
  try {
    const product = await addReviewService(req.params.id, req.user, req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};
