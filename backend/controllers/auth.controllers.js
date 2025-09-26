import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const login = async (req, res) => {
  try {
    const token = await jwt.sign(
      { id: "2", username: "ibrahim" },
      process.env.JWT_SECRET
    );
    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};
