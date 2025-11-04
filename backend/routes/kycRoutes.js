import express from "express";
import { uploadKyc } from "../controllers/kycController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, uploadKyc);

export default router;
