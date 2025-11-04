// src/app/page.jsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      // If logged in → send user to dashboard
      router.push("/dashboard");
    } else {
      // If not logged in → send user to signin
      router.push("/signin");
    }
  }, [router]);

  return (
    <main className="flex items-center justify-center min-h-screen ">
      <h1 className="text-xl">Loading...</h1>
    </main>
  );
}
