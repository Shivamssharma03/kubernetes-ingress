import User from "../models/User.js";
import Kyc from "../models/ Kyc.js";

// Approve KYC
export const approveKyc = async (req, res) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);

    if (!user || user.kycStatus !== "pending") {
      return res.status(404).json({ success: false, message: "User not found or not pending" });
    }

    user.kycStatus = "approved";
    await user.save();

    res.json({ success: true, message: "KYC approved", user });
  } catch (err) {
    console.error("approveKyc error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get pending users
export const getPendingUsers = async (req, res) => {
  try {
    const users = await User.find({ kycStatus: "pending" })
      .select("username email role kycRef")
      .populate("kycRef");

    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal error" });
  }
};

// Create Sub-account
export const createSubAccount = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email & password required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const username = email.split("@")[0];
    const user = new User({ email, password, username, createdBy: req.user._id });
    await user.save();

    res.status(201).json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: "Internal error" });
  }
};

// Delete Sub-account
export const deleteSubAccount = async (req, res) => {
  try {
    const { userId } = req.body;
    await User.findByIdAndDelete(userId);
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Sub-accounts
export const getSubAccounts = async (req, res) => {
  try {
    const users = await User.find({ createdBy: req.user._id }).select("email username role createdAt");
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ message: "Internal error" });
  }
};
