// src/components/auth/AuthLayout.jsx
"use client";

import LeftPanel from "@/components/auth/LeftPanel";
import RightPanel from "@/components/auth/RightPanel";
import SignupForm from "@/components/auth/SignupForm";

export default function AuthLayout({ variant }) {
  const isGuest = variant === "guest";

  return (
    <div className="h-[96%] border  md:h-[85%] w-[90%] rounded-2xl flex justify-center items-center flex-col md:flex-row bg-white mx-auto mt-8">
      <div className="h-full md:w-[50%] w-full flex items-center justify-center p-3">
        <LeftPanel variant={variant} />
      </div>
      <div className="md:w-[50%] w-full h-full flex items-center md:justify-start justify-center">
        {variant === "signup" || variant === "guest" ? (
          <SignupForm isGuest={isGuest} />
        ) : (
          <RightPanel variant={variant} />
        )}
      </div>
    </div>
  );
}
