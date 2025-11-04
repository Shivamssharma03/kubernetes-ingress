// src/components/auth/LeftPanel.jsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LeftPanel({ variant }) {
  const pathname = usePathname();
  const [error, setError] = useState(null);
  const { loginWithGoogle, loading } = useAuth();
  const isGuest = pathname === "/guest";

  const handleGoogleAuth = async () => {
    try {
      setError(null);
      await loginWithGoogle();
    } catch (e) {
      setError(e?.message || "Google sign-in failed");
    }
  };

  return (
    <div className="text-center w-full px-8 flex flex-col gap-4 h-full justify-center items-center">
      {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}

      {variant === "signin" && (
        <div className="flex flex-col mb-5 gap-6">
          <img src="/images/logo.png" alt="Logo" className="mx-auto h-44 w-44" />
          <h2 className="sm:text-4xl text-3xl mb-2 font-semibold">Welcome again!</h2>

          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className={`flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-full hover:shadow mx-auto ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            <img src="/images/google.png" alt="Google Icon" className="h-5 w-5" />
            <span className="text-sm font-medium">{loading ? "Signing in..." : "Sign in with Google"}</span>
          </button>

          <p className="text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[#007AFF] hover:underline font-medium">
              Sign up
            </Link>
          </p>
          <Link href="/forgot-password" className="text-[#007AFF] text-sm underline">
            Forgotten Password?
          </Link>
        </div>
      )}

      {variant === "signup" && (
        <div className="flex flex-col sm:gap-10 mb-8 items-center justify-center gap-4 h-full">
          <img src="/images/logo.png" alt="Logo" className="mx-auto h-44 w-44" />
          <h2 className="sm:text-4xl text-3xl font-semibold">
            {isGuest ? "Guest Access" : "Get Started today"}
          </h2>

          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className={`flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-full hover:shadow mx-auto ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            <img src="/images/google.png" alt="Google Icon" className="h-5 w-5" />
            <span className="text-sm font-medium">{loading ? "Signing up..." : "Sign up with Google"}</span>
          </button>

          <div>
            <p className="text-sm mb-4">
              Have an account?{" "}
              <Link href="/signin" className="text-[#007AFF] hover:underline font-medium">
                Sign In
              </Link>
            </p>
            <div className="flex items-center space-x-1">
              <span className="text-black font-semibold">&gt;</span>
              <Link href="/guest" className="text-[#007AFF] hover:underline cursor-pointer font-medium">
                Create guest account
              </Link>
            </div>
          </div>
        </div>
      )}

      {variant === "guest" && (
        <div className="flex flex-col sm:gap-10 mb-8 items-center justify-center gap-4 h-full">
          <img src="/images/logo.png" alt="Logo" className="mx-auto h-44 w-44" />
          <h2 className="sm:text-4xl text-3xl font-semibold">Guest Access</h2>
          <div>
            <p className="text-sm mb-4">
              Have an account?{" "}
              <Link href="/signin" className="text-[#007AFF] font-medium">Sign In</Link>
            </p>
            <p className="text-sm">
              Want full access?{" "}
              <Link href="/signup" className="text-[#007AFF] font-medium">Sign Up</Link>
            </p>
          </div>
        </div>
      )}

      {variant === "reset" && (
        <div className="flex flex-col gap-8 justify-center items-center">
          <img src="/images/logo.png" alt="Logo" className="mx-auto h-44 w-44" />
          <h2 className="sm:text-4xl text-3xl font-semibold">Lost Credentials?</h2>
          <div className="flex gap-2">
            <p>Go to</p>
            <Link href="/signin" className="text-[#007AFF] font-medium underline">Sign In</Link>
          </div>
        </div>
      )}

      {variant === "changepassword" && (
        <div className="flex flex-col gap-6 justify-center items-center">
          <img src="/images/logo.png" alt="Logo" className="mx-auto h-44 w-44" />
          <h2 className="sm:text-4xl text-3xl font-semibold my-2">Set up password</h2>
          <div className="flex gap-2">
            <p>Go to</p>
            <Link href="/signin" className="text-[#007AFF] font-medium underline">Sign In</Link>
          </div>
        </div>
      )}
    </div>
  );
}
