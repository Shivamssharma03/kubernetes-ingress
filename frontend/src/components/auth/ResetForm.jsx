// src/components/auth/ResetForm.jsx
"use client";
import { useState } from "react";
import { api } from "@/lib/apiClient";

export default function ResetForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.post("/api/auth/forgot", { email });
      setMsg("If your email exists, a reset link was sent.");
    } catch {
      setMsg("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Forgot Password</h1>
      <input
        type="email"
        className="w-full border px-3 py-2 mb-4"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Sending..." : "Send reset link"}
      </button>
      {msg && <p className="mt-4">{msg}</p>}
    </div>
  );
}
