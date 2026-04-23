import { Router } from "express";
import { registerUser } from "../controllers/auth.controllers.js";

const authRouter = Router();

authRouter.post("/user/register", registerUser);

export default authRouter;
