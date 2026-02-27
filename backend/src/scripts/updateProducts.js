// scripts/updateProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";

dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Product.updateMany(
    {},
    {
      $set: {
        reviews: [],
        numReviews: 0,
        averageRating: 0,
      },
    }
  );

  console.log("Cập nhật sản phẩm thành công");
  process.exit();
};

run();
