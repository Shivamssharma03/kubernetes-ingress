// src/components/auth/SignupForm.jsx
"use client";
import { useState } from "react";
import { FiEye } from "react-icons/fi";
import { LuEyeClosed } from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";

export default function SignupForm({ isGuest = false }) {
  const { signup, signupGuest, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [username, setUsername]         = useState("");
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError]               = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      if (isGuest) {
        await signupGuest({ username, email, password });
      } else {
        await signup({ username, email, password });
      }
    } catch (err) {
      setError(err?.message || "Signup failed");
    }
  };

  return (
    <div className="w-[75%] h-full flex flex-col items-center justify-center">
      <h2 className="sm:text-4xl text-2xl mb-3 sm:mb-6 sm:pb-4 font-medium w-full text-left">
        {isGuest ? "Guest Sign Up" : "Sign Up"}
      </h2>

      {error && <div className="mb-4 w-full p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}

      <form className="flex flex-col sm:gap-12 gap-2 w-full" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 w-full">
          <div>
            <label className="block text-sm mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              className="w-full border border-black rounded-xl px-4 py-1 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full border border-black rounded-xl px-4 py-1 outline-none"
              placeholder="john.doe@example.com"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full border border-black rounded-xl px-4 py-1 pr-10 outline-none"
              placeholder="Enter password"
              required
              minLength={6}
            />
            <button
              type="button"
              onClick={()=>setShowPassword(!showPassword)}
              className="absolute top-[35px] right-3 text-gray-600"
            >
              {showPassword ? <FiEye size={18}/> : <LuEyeClosed size={18}/>}
            </button>
          </div>

          <div className="relative">
            <label className="block text-sm mb-1">Confirm password</label>
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
              className="w-full border border-black rounded-xl px-4 py-1 pr-10 outline-none"
              placeholder="Confirm password"
              required
            />
            <button
              type="button"
              onClick={()=>setShowConfirm(!showConfirm)}
              className="absolute top-[35px] right-3 text-gray-600"
            >
              {showConfirm ? <FiEye size={18}/> : <LuEyeClosed size={18}/>}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm w-full justify-between">
          <div className="flex gap-2">
            <input type="checkbox" id="terms" className="accent-black" required />
            <label htmlFor="terms">
              I agree to the <a href="#" className="underline">terms & policy</a>
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 text-base bg-blue-600 text-white font-medium py-1 rounded-lg hover:bg-blue-500 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Signing up..." : "Sign up"}
          </button>
        </div>
      </form>
    </div>
  );
}
