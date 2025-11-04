// src/components/auth/SigninForm.jsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { FiEye } from "react-icons/fi";
import { LuEyeClosed } from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";

export default function SigninForm() {
  const { loginWithPassword, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [error, setError]         = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginWithPassword(email, password);
      // redirect handled in context or you can push here
    } catch (err) {
      setError(err?.message || "Login failed");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex justify-center flex-col">
      <h2 className="text-[32px] font-medium mb-6 text-center sm:text-left">Sign In</h2>

      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm mb-2">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border border-black rounded-xl px-4 py-1 outline-none placeholder:text-gray-400"
            required
          />
        </div>

        <div className="relative">
          <label className="block text-sm mb-2">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full border border-black rounded-xl px-4 py-1 pr-10 outline-none placeholder:text-gray-400"
            required
          />
          <button
            type="button"
            onClick={()=>setShowPassword(!showPassword)}
            className="absolute right-3 top-[35px] text-gray-600"
          >
            {showPassword ? <FiEye  size={18}/> : <LuEyeClosed size={18}/>}
          </button>
        </div>

        <div className="w-full flex items-center justify-between">
          <Link href="/forgot-password" className="text-sm text-blue-600 underline">Forgot password?</Link>
          <button
            type="submit"
            disabled={loading}
            className={`bg-blue-600 text-white font-medium py-1 px-6 rounded-xl hover:bg-blue-500 transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
}
