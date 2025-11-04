// backend/middleware/authMiddleware.js
import { verifyAccess } from "../utils/jwt.js";
import User from "../models/User.js";

export default async function authMiddleware(req, res, next) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: "No token provided" });

  try {
    const token = h.split(" ")[1];
    const decoded = verifyAccess(token);

    const user = await User.findById(decoded.uid).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
