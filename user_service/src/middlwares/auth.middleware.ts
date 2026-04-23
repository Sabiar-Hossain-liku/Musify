import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { UserSchema, type IUser } from "../models/user.model.js";

export interface AuthinticatedRequest extends Request {
  user?: IUser | null;
}

export const authMiddleware = async (
  req: AuthinticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.token as string;

  if (!token) {
    return res.status(401).json({ message: "Please login" });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as JwtPayload;

    if (!decoded || !decoded._id) {
      return res.status(401).json({ message: "Invalid token" });
    }

    const userId = decoded._id as string;

    const user = await UserSchema.findById(userId);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
