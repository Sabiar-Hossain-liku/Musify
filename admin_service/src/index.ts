import cloudinary from "cloudinary";
import dotenv from "dotenv";
import express from "express";
import { initDB } from "./config/db.js";

dotenv.config();

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME as string,
  api_key: process.env.CLOUDINARY_API_KEY as string,
  api_secret: process.env.CLOUDINARY_secret_KEY as string,
});

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 7000;

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Admin service is running on port 7000");
  });
});
