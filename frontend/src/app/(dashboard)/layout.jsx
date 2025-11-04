// src/app/(dashboard)/layout.jsx

import Sidebar from "@/components/dashboard/Sidebar";


export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-full w-full">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 h-full  overflow-y-auto p-4">
        {children}
      </main>
    </div>
  );
}
