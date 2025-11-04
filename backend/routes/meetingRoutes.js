// backend/routes/meetingRoutes.js
import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createMeeting, generateToken } from "../controllers/meetingController.js";

const router = Router();

router.post("/create", authMiddleware, createMeeting);
router.post("/token", authMiddleware, generateToken);

export default router;
