// backend/server.js
import dotenv from "dotenv";

// Load environment variables FIRST
const envFile = `.env.${process.env.NODE_ENV || "local"}`;
dotenv.config({ path: envFile });
console.log(`Loaded environment from: ${envFile}`);

// NOW you can log the loaded keys
// console.log("ENV loaded keys:", Object.keys(process.env).filter(k => k.startsWith("JWT")));

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./utils/db.js";
import adminRoutes from "./routes/adminRoutes.js";
import kycRoutes from "./routes/kycRoutes.js";
import meetingRoutes from "./routes/meetingRoutes.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Check if frontend origin is loaded
// console.log("frontend origin:", process.env.FRONTEND_ORIGIN);

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN, 
  credentials: true,
}));

connectDB();
console.log(process.env.PORT, "port");

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/meeting", meetingRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/kyc", kycRoutes);

const port = process.env.PORT || 5001;
app.listen(port, () => console.log("API on", port));