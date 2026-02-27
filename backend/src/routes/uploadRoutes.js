import express from "express";
import upload from "../config/multer.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";


const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize("admin"),
  upload.single("image"),
  (req, res) => {
    res.json({
      message: "Upload thành công",
      imageUrl: `/uploads/${req.file.filename}`,
    });
  }
);

export default router;