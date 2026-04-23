import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  role: string;
  playlist: string[];
}

const schema: Schema<IUser> = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, default: "user" },
    playlist: [{ type: String, required: true }],
  },
  { timestamps: true },
);

export const UserSchema = mongoose.model<IUser>("User", schema);
