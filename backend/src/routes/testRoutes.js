import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";


const router = express.Router();

// user nào login cũng vào được
router.get("/profile", authenticate, (req, res) => {
  res.json(req.user);
});

// chỉ admin
router.get("/admin", authenticate, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome admin" });
});

export default router;