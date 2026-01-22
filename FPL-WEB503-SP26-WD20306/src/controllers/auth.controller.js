import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { asyncHandler } from "../utils/asyncHandler";

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "Email đã được sử dụng" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({ username, email, password: passwordHash });
  user.password = undefined;

  return user;
});
