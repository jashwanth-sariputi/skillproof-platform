"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, UserRole } from "@/context/AuthContext";
import { ShieldCheck, User, Building2, Lock, Mail, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [role, setRole] = useState<UserRole>("CANDIDATE");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [headline, setHeadline] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
      const res = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
          role,
          headline: headline || undefined,
          companyName: role === "RECRUITER" ? companyName : undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to register account");
      }

      const data = await res.json();
      login(data.accessToken, data.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/20">
            <ShieldCheck className="w-7 h-7 text-navy-950 font-bold" />
          </div>
          <h2 className="text-2xl font-bold text-white">Create your SkillProof Account</h2>
          <p className="text-xs text-gray-400">
            Select your account type to start evidence verification or talent discovery
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("CANDIDATE")}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
              role === "CANDIDATE"
                ? "bg-navy-800 border-cyan-400 ring-1 ring-cyan-400"
                : "bg-navy-900 border-navy-800 hover:border-navy-700"
            }`}
          >
            <User className={`w-5 h-5 mb-2 ${role === "CANDIDATE" ? "text-cyan-400" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-bold text-white">Candidate / Student</p>
              <p className="text-[11px] text-gray-400">Verify skills & earn credentials</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setRole("RECRUITER")}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
              role === "RECRUITER"
                ? "bg-navy-800 border-emerald-400 ring-1 ring-emerald-400"
                : "bg-navy-900 border-navy-800 hover:border-navy-700"
            }`}
          >
            <Building2 className={`w-5 h-5 mb-2 ${role === "RECRUITER" ? "text-emerald-400" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-bold text-white">Recruiter / Company</p>
              <p className="text-[11px] text-gray-400">Discover evidence-backed talent</p>
            </div>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-navy-900/90 border border-navy-800 space-y-4 shadow-xl">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">First Name</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Alex"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Last Name</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Rivera"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Password (min. 8 characters)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {role === "CANDIDATE" ? (
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Professional Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Distributed Systems Engineer"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Company / Organization Name</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Stripe, OpenAI, Google"
                className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-navy-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-gray-400">
          Already registered?{" "}
          <Link href="/login" className="text-cyan-400 hover:underline">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
}
