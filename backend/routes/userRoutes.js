// backend/routes/userRoutes.js
import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.get("/me", authMiddleware, async (req, res) => {
  res.json({ user: req.user });
});

export default router;
