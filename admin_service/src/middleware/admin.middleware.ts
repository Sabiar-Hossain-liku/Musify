import type { Request, Response, NextFunction } from "express";
import axios from "axios";

interface IUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  password: string;
  playlist: string[];
}

interface AuthinticatedRequest extends Request {
  user?: IUser | null;
}

export const isAuth = async (
  req: AuthinticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.headers.token as string;

    if (!token) {
      return res.status(401).json({ message: "Please login" });
    }

    const response = await axios.get(
      process.env.USER_SERVICE_URL + "/api/v1/auth/verify",
      {
        headers: {
          token: token,
        },
      },
    );

    req.user = response.data;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Please login" });
  }
};
