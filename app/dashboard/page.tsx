"use client";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session } = useSession();
  const [qrCode, setQrCode] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const [message, setMessage] = useState("");
  const [show2FA, setShow2FA] = useState(false);

  const setup2FA = async () => {
    const res = await fetch("/api/2fa", { method: "POST" });
    const data = await res.json();
    setQrCode(data.qrCode);
    setShow2FA(true);
  };

  const verify2FA = async () => {
    const res = await fetch("/api/2fa", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: otpToken }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    if (res.ok) setShow2FA(false);
  };

  const roleColors: Record<string, string> = {
    ADMIN: "bg-red-100 text-red-700 border-red-200",
    USER: "bg-blue-100 text-blue-700 border-blue-200",
    GUEST: "bg-gray-100 text-gray-700 border-gray-200",
  };

  const role = (session?.user as any)?.role || "USER";
  const twoFactorEnabled = (session?.user as any)?.twoFactorEnabled;

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <div className="flex gap-3">
            {role === "ADMIN" && (
              <Link href="/admin" className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition">
                Admin Panel
              </Link>
            )}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-xl transition"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* User Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center gap-4">
            {session?.user?.image ? (
              <img src={session.user.image} alt="avatar" className="w-16 h-16 rounded-full ring-4 ring-purple-100" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-2xl font-bold">
                {session?.user?.name?.[0] || "U"}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-gray-900">{session?.user?.name}</h2>
              <p className="text-gray-500 text-sm">{session?.user?.email}</p>
              <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold border ${roleColors[role]}`}>
                {role}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-purple-600">✓</p>
            <p className="text-sm text-gray-500 mt-1">Authenticated</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-blue-600">{role}</p>
            <p className="text-sm text-gray-500 mt-1">Access Level</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-green-600">{twoFactorEnabled ? "ON" : "OFF"}</p>
            <p className="text-sm text-gray-500 mt-1">2FA Status</p>
          </div>
        </div>

        {/* 2FA Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Two-Factor Authentication</h3>
              <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
            </div>
            {!twoFactorEnabled && (
              <button
                onClick={setup2FA}
                className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition"
              >
                Enable 2FA
              </button>
            )}
            {twoFactorEnabled && (
              <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                ✓ Enabled
              </span>
            )}
          </div>

          {show2FA && qrCode && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-3">Scan this QR code with Google Authenticator or Authy:</p>
              <img src={qrCode} alt="QR Code" className="w-40 h-40 mx-auto mb-4" />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={otpToken}
                  onChange={(e) => setOtpToken(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={verify2FA}
                  className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition"
                >
                  Verify
                </button>
              </div>
            </div>
          )}

          {message && (
            <p className={`mt-3 text-sm font-medium ${message.includes("success") ? "text-green-600" : "text-red-600"}`}>
              {message}
            </p>
          )}
        </div>

        {/* RBAC Info */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Role-Based Access Control</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { role: "ADMIN", color: "red", perms: ["Full access", "Manage users", "View all data", "System settings"] },
              { role: "USER", color: "blue", perms: ["View dashboard", "Edit own profile", "Use features", "Basic access"] },
              { role: "GUEST", color: "gray", perms: ["View public pages", "Limited access", "Read only", "No profile edit"] },
            ].map((r) => (
              <div key={r.role} className={`p-4 rounded-xl border ${r.role === role ? `bg-${r.color}-50 border-${r.color}-200` : "bg-gray-50 border-gray-100"}`}>
                <p className={`font-bold text-sm mb-2 text-${r.color}-700`}>{r.role}</p>
                <ul className="space-y-1">
                  {r.perms.map((p) => (
                    <li key={p} className="text-xs text-gray-600 flex items-center gap-1">
                      <span className="text-green-500">✓</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
