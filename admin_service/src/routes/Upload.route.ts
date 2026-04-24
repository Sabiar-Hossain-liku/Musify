import express from "express";
import { isAuth } from "../middleware/admin.middleware.js";
import { addAlbum } from "../controllers/upload.controllers.js";
import uploadFile from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/album/new", isAuth, uploadFile, addAlbum);
