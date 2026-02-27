import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import path from "path";
import uploadRoutes from "./routes/uploadRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import { apiLimiter } from "./middlewares/rateLimitMiddleware.js";
import { requireHTTPS } from "./middlewares/httpsMiddleware.js";
import helmet from "helmet";
import paymentRoutes from "./routes/paymentRoutes.js";


dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(requireHTTPS);

// middleware
app.use("/api", apiLimiter);
app.use("/api/auth", authRoutes);
// api
app.use("/api/test", testRoutes);
app.use("/api/products", productRoutes);
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));
app.use("/api/upload", uploadRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/payments", paymentRoutes);



app.get("/", (req, res) => {
  res.send("API Electronics Shop is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});