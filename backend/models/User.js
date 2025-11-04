// backend/models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true, required: true },
  password: String,
  firebaseUid: String,
  authMethod: { type: String, enum: ["email", "google"], default: "email" },
  avatar: String,
  role: {
    type: String,
    enum: ["User","Admin","Superadmin","Expert","Stakeholder","Guest","Individual","user","admin","superadmin","expert","stakeholder","guest","individual"],
    default: "user",
  },
  kycStatus: {
    type: String,
    enum: ["not_started", "pending", "approved", "rejected"],
    default: "not_started",
  },
  profilePhotoUrl: String,
  kycRef: { type: mongoose.Schema.Types.ObjectId, ref: "Kyc" },

  // reset fields
  resetPasswordToken: String,
  resetPasswordExpires: Date,
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", userSchema);
