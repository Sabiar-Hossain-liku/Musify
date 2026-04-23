import { UserSchema } from "../models/user.model.js";
import bcrypt from "bcrypt";
import TryCatch from "../utils/TryCatch.js";
import jwt from "jsonwebtoken";
import { RegisterValidation } from "../Schemas/RegisterSchema.js";
import { SigninValidation } from "../Schemas/SigninSchema.js";
import type { AuthinticatedRequest } from "../middlwares/auth.middleware.js";

export const registerUser = TryCatch(async (req, res) => {
  const ParsedDatawithSuccess = RegisterValidation.safeParse(req.body);

  if (!ParsedDatawithSuccess.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: ParsedDatawithSuccess.error,
    });
  }

  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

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

export const loginUser = TryCatch(async (req, res) => {
  const ParsedDatawithSuccess = SigninValidation.safeParse(req.body);

  if (!ParsedDatawithSuccess.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: ParsedDatawithSuccess.error,
    });
  }

  const { email, password } = req.body;

  const user = await UserSchema.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(404).json({
      message: "password incorrect",
    });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });

  res.status(200).json({
    message: "User logged in User",
    token,
    user,
  });
});

export const myProfile = TryCatch(async (req: AuthinticatedRequest, res) => {
  const user = req.user;
  res.json(user);
});
