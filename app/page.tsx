import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Me</h1>
          <p className="text-gray-500 mb-8">
            Secure authentication with OAuth, Two-Factor Authentication, and Role-Based Access Control
          </p>
          <div className="space-y-3">
            <Link href="/login" className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition duration-200">
              Sign In
            </Link>
            <Link href="/register" className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-xl transition duration-200">
              Create Account
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-purple-50 rounded-xl">
              <p className="text-xs font-semibold text-purple-700">OAuth</p>
              <p className="text-xs text-gray-500 mt-1">Google & GitHub</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <p className="text-xs font-semibold text-blue-700">2FA</p>
              <p className="text-xs text-gray-500 mt-1">TOTP Authenticator</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <p className="text-xs font-semibold text-green-700">RBAC</p>
              <p className="text-xs text-gray-500 mt-1">3 Role Levels</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
