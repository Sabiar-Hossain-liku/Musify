import { Router } from "express";
import {
  loginUser,
  myProfile,
  registerUser,
} from "../controllers/auth.controllers.js";
import { authMiddleware } from "../middlwares/auth.middleware.js";

const authRouter = Router();

authRouter.post("/user/register", registerUser);
authRouter.post("/user/login", loginUser);
authRouter.get("/user/me", authMiddleware, myProfile);

export default authRouter;
