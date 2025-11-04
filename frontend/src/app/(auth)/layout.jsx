// src/app/(auth)/layout.jsx
export default function AuthPagesLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      {children}
    </div>
  );
}
