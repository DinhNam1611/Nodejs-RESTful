import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { asyncHandler } from "../utils/asyncHandler";
import jwt from "jsonwebtoken";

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

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: "Email khong ton tai",
    });
  }
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    return res.status(400).json({
      message: "Mat khau khong dung",
    });
  }

  const token = jwt.sign({ email: user.email, role: user.role }, "123456", {
    expiresIn: "1d",
  });
  user.password = undefined;

  return { user, token };
});
