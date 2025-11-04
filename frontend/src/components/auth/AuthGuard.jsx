// src/components/auth/AuthGuard.jsx
"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuard({ children, roles }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      // not loaded yet? a real app would add a loading state
    }
  }, [user]);

  if (!user) return null;

  if (roles && !roles.includes(user.role)) {
    router.replace("/auth/signin");
    return null;
  }

  return children;
}
