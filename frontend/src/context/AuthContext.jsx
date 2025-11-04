"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { api, injectGetAccessToken } from "@/lib/apiClient";
import { auth, googleProvider, signInWithPopup, sendPasswordResetEmail, confirmPasswordReset, verifyPasswordResetCode } from "@/utils/firebase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser]   = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  // 👉 Always inject the *latest* token into apiClient
  useEffect(() => {
    injectGetAccessToken(() => token);
  }, [token]);

  // 👉 Restore token from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("token");
    if (stored) setToken(stored);
  }, []);

  // 👉 Load user if token is available
  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        const { data } = await api.get("/api/user/me"); // ✅ correct endpoint
        setUser(data.user || null);
      } catch {
        setUser(null);
      }
    };
    load();
  }, [token]);

  useEffect(() => {
    if (user && pathname?.startsWith("/auth")) {
      router.replace("/dashboard");
    }
  }, [user, pathname, router]);

  const loginWithPassword = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      setUser(data.user);
      setToken(data.token);

      // persist
      localStorage.setItem("token", data.token);

      router.replace("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const signup = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/signup", { username, email, password });
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("token", data.token);

      router.replace("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const signupGuest = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/guest", { username, email, password });
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("token", data.token);

      router.replace("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      const { data } = await api.post("/api/auth/firebase", { idToken });
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("token", data.token);

      router.replace("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem("token");
      router.replace("/auth/signin");
    }
  };

  const sendResetEmail = async (email) => {
    await sendPasswordResetEmail(auth, email, {
      url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/reset`,
      handleCodeInApp: true,
    });
  };

  const verifyResetCode = (oobCode) => verifyPasswordResetCode(auth, oobCode);
  const confirmReset    = (oobCode, newPassword) => confirmPasswordReset(auth, oobCode, newPassword);

  const value = useMemo(
    () => ({
      user, token, loading,
      loginWithPassword, signup, signupGuest, loginWithGoogle, logout,
      sendResetEmail, verifyResetCode, confirmReset
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
