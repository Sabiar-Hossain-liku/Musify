import { UserSchema } from "../models/user.model.js";
import bcrypt from "bcrypt";
import TryCatch from "../utils/TryCatch.js";
import jwt from "jsonwebtoken";

export const registerUser = TryCatch(async (req, res) => {
  const { username, email, password } = req.body;

  let user = await UserSchema.findOne({ email });

  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  user = await UserSchema.create({
    username,
    email,
    password: hashedPassword,
    role: "user",
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });

  res.status(201).json({
    message: "User register User",
  });
});
