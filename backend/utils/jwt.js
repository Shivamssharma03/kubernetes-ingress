import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.NODE_ENV || "local"}` });

const ACCESS_SECRET  = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

// Utility function to set the refresh token cookie
export const setRefreshCookie = (res, token) => {
    res.cookie("refresh_token", token, {
        httpOnly: true, // Prevents client-side JS access (security against XSS)
        secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
        sameSite: "strict", // Protects against CSRF
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    });
};

// Utility function to clear the refresh token cookie upon logout or failure
export const clearRefreshCookie = (res) => {
    res.cookie("refresh_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        expires: new Date(0), // Sets expiry date to the past
    });
};

// --- Tokens Definition ---
export const signAccess = (payload) =>
  // ACCESS TOKEN: Now set to 15 minutes
  jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m" });

export const signRefresh = (payload) =>
  // REFRESH TOKEN: Remains 7 days
  jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });


export const verifyAccess = (t) => jwt.verify(t, ACCESS_SECRET);
export const verifyRefresh = (t) => jwt.verify(t, REFRESH_SECRET);
