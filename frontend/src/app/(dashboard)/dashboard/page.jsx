// src/app/dashboard/page.jsx
"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/apiClient";
import AuthGuard from "@/components/auth/AuthGuard";
import KYCNotice from "@/components/dashboard/Kyc";
import SuperAdmin from "@/components/dashboard/roles/superadmin/SuperAdmin";
import Individual from "@/components/dashboard/roles/individual/Individual";
import Expert from "@/components/dashboard/roles/expert/Expert";
import DashboardLayout from "../layout";

export default function Dashboard() {
  const [kyc, setKyc] = useState(false);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/api/user/me");
        const u = data?.user;
        if (u?.kycStatus === "approved") setKyc(true);
        else setKyc(false);
        setRole(u?.role || "user");
      } catch (e) {
        setRole("user");
        setKyc(false);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return 
  <div>

    Loading...;
  </div>

  // normalize roles (because your DB has many variants)
  const r = (role || "").toLowerCase();

  return (
    <AuthGuard>
      
        {r === "superadmin" && <SuperAdmin/>}

        {r === "admin" && (kyc ? <SuperAdmin/> : <KYCNotice/>)}

        {["individual", "stakeholder"].includes(r) && (kyc ? <Individual/> : <KYCNotice />)}

        {r === "guest" && <Individual/>}

        {r === "expert" && (kyc ? <Expert/> : <KYCNotice />)}

        {["user", ""].includes(r) && <KYCNotice />}
      
    </AuthGuard>
  );
}

