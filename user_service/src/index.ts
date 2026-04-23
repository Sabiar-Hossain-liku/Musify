import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRouter from "./routes/auth.router.js";

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

app.use("/api/v1", authRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("User service is running on port 3000");
});
