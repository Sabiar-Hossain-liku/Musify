import { Router } from "express";
import { loginUser, registerUser } from "../controllers/auth.controllers.js";

const authRouter = Router();

authRouter.post("/user/register", registerUser);
authRouter.post("/user/login", loginUser);

export default authRouter;
