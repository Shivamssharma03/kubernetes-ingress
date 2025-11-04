// src/components/auth/ChangePasswordForm.jsx
"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/apiClient";

export default function ChangePasswordForm() {
  const sp = useSearchParams();
  const router = useRouter();

  const token = sp.get("token");
  const email = sp.get("email");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");

  const handleReset = async () => {
    if (password !== confirm) {
      setMsg("Passwords don’t match");
      return;
    }
    try {
      await api.post("/api/auth/reset", { token, email, newPassword: password });
      setMsg("Password reset successful! Redirecting...");
      setTimeout(() => router.push("/auth/signin"), 2000);
    } catch {
      setMsg("Reset link invalid or expired.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Reset Password</h1>
      <input
        type="password"
        placeholder="New password"
        className="w-full border px-3 py-2 mb-3"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm password"
        className="w-full border px-3 py-2 mb-3"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <button
        onClick={handleReset}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Change password
      </button>
      {msg && <p className="mt-4">{msg}</p>}
    </div>
  );
}
