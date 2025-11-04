// backend/utils/db.js
import mongoose from "mongoose";

export default async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.MONGO_DB || "meeting_suite",
  });
  console.log("Mongo connected");
}
