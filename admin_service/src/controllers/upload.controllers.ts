import cloudinary from "cloudinary";
import type { Request, Response } from "express";

import TryCatch from "../utils/TryCatch.js";
import getBuffer from "../config/dataURI.js";
import { db } from "../config/db.js";

interface AuthinticatedRequest extends Request {
  user?: {
    _id: string;
    role: string;
  };
}

export const addAlbum = TryCatch(async (req: AuthinticatedRequest, res) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  const { title, description } = req.body;

  const file = req.file;

  if (!file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const fileBuffer = getBuffer(file);

  if (!fileBuffer || !fileBuffer.content) {
    return res.status(400).json({ message: "Invalid file" });
  }

  const cloud = await cloudinary.v2.uploader.upload(fileBuffer.content, {
    folder: "album",
  });

  const result = await db`
    INSERT INTO albums (title, description, thumbnail_url) VALUES (${title}, ${description}, ${cloud.secure_url}) RETURNING *
    `;

  res.json({ message: "Album Created" });
});
