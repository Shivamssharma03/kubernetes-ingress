// backend/routes/authRoutes.js
import { Router } from "express";
import {
  signup, signupGuest, login, loginWithFirebase,
   refresh, logout, forgot, reset,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/guest", signupGuest);
router.post("/login", login);

// 🔥 Firebase ↔ Backend exchange endpoint
router.post("/firebase", loginWithFirebase);

// router.get("/me", authMiddleware, me);
router.post("/refresh", refresh);
router.post("/logout", logout);

// If you keep self-hosted reset:
router.post("/forgot", forgot);
router.post("/reset", reset);

export default router;
