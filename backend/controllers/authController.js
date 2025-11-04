// backend/controllers/authController.js
import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";
import { signAccess, signRefresh, verifyRefresh } from "../utils/jwt.js";
import { adminAuth } from "../utils/firebaseAdmin.js";
import { sendResetEmail } from "../utils/mailer.js"; 

// --- Cookie Helper ---
const setRefreshCookie = (res, token) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7d
  });
};

export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ error: "Email already in use" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hash,
      role: "user",
      authMethod: "email",
    });

    const access = signAccess({ uid: user._id, email, role: user.role });
    const refresh = signRefresh({ uid: user._id, email, role: user.role });
    setRefreshCookie(res, refresh);

    return res.status(201).json({
      token: access,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        kycStatus: user.kycStatus,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
};


export const signupGuest = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: "Missing fields" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already in use" });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({
    username, email, password: hash, role: "guest", authMethod: "email",
  });

  const access = signAccess({ uid: user._id, email, role: user.role });
  const refresh = signRefresh({ uid: user._id, email, role: user.role });
  setRefreshCookie(res, refresh);

  return res.status(201).json({
    token: access,
    user: { id: user._id, username: user.username, email, role: user.role, kycStatus: user.kycStatus },
  });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const access = signAccess({ uid: user._id, email, role: user.role });
    const refresh = signRefresh({ uid: user._id, email, role: user.role });
    setRefreshCookie(res, refresh);

    return res.json({
      token: access,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        kycStatus: user.kycStatus,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

export const loginWithFirebase = async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ error: "Missing idToken" });

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    const { uid, email, name, picture } = decoded;

    let user = await User.findOne({ email });
    const isNew = !user;

    if (!user) {
      user = await User.create({
        username: name || email.split("@")[0],
        email,
        firebaseUid: uid,
        authMethod: "google",
        avatar: picture || "",
        role: "user",
      });
    } else {
      if (!user.firebaseUid) user.firebaseUid = uid;
      if (!user.authMethod) user.authMethod = "google";
      if (picture && !user.avatar) user.avatar = picture;
      await user.save();
    }

    const access = signAccess({ uid: user._id, email: user.email, role: user.role });
    const refresh = signRefresh({ uid: user._id, email: user.email, role: user.role });
    setRefreshCookie(res, refresh);

    return res.status(isNew ? 201 : 200).json({
      token: access,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        kycStatus: user.kycStatus,
      },
      isNewUser: isNew,
    });
  } catch (e) {
    console.error("Firebase login error:", e);
    return res.status(401).json({ error: "Invalid Firebase token" });
  }
};


// export const me = async (req, res) => {
//   res.json({ user: req.user });
//   console.log(user, "user")
// };

export const refresh = async (req, res) => {
  const t = req.cookies.refreshToken;
  if (!t) return res.status(401).json({ error: "No refresh token" });

  try {
    const decoded = verifyRefresh(t);
    const user = await User.findById(decoded.uid);
    if (!user) return res.status(404).json({ error: "User not found" });

    const access = signAccess({ uid: user._id, email: user.email, role: user.role });
    return res.json({ token: access });
  } catch (err) {
    return res.status(401).json({ error: "Invalid refresh token" });
  }
};

// --- LOGOUT ---
export const logout = async (_req, res) => {
  res.clearCookie("refreshToken", { path: "/" });
  res.json({ success: true });
};

// ——— Optional: Self-hosted password reset (you can keep or skip if using Firebase reset) ———
const resetTokens = new Map();

export const forgot = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email required" });

  const user = await User.findOne({ email });
  if (!user) return res.status(200).json({ success: true }); // don’t reveal

  const token = crypto.randomBytes(32).toString("hex");
  const expires = Date.now() + 3600 * 1000; // 1h

  user.resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");
  user.resetPasswordExpires = expires;
  await user.save();

  const link = `${process.env.FRONTEND_URL}/api/auth/reset?token=${token}&email=${encodeURIComponent(email)}`;
  await sendResetEmail(email, link);

  return res.json({ success: true });
};

export const reset = async (req, res) => {
  const { token, email, newPassword } = req.body;
  if (!token || !email || !newPassword) return res.status(400).json({ error: "Missing fields" });

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    email,
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ error: "Invalid or expired reset token" });

  const hash = await bcrypt.hash(newPassword, 10);
  user.password = hash;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  return res.json({ success: true });
};
