"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { 
  ShieldCheck, 
  Award, 
  Code2, 
  Users, 
  LogOut, 
  LayoutDashboard, 
  BookOpen,
  Briefcase,
  Github,
  MessageSquare,
  GitFork,
  Target,
  FileCheck2,
  FlaskConical
} from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-navy-700/60 bg-navy-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-6 h-6 text-navy-950 font-bold" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              SKILL<span className="text-cyan-400">PROOF</span>
            </span>
            <span className="text-[10px] text-gray-400 block -mt-1 tracking-wider uppercase font-medium">
              Skill Intelligence
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-4 text-xs font-medium text-gray-300">
          <Link href="/skills" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            Skills
          </Link>
          <Link href="/challenges" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <Code2 className="w-3.5 h-3.5 text-purple-400" />
            Arena
          </Link>
          <Link href="/skill-graph" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <GitFork className="w-3.5 h-3.5 text-emerald-400" />
            Graph
          </Link>
          <Link href="/gap-analysis" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-cyan-400" />
            Gaps
          </Link>
          <Link href="/viva" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            Viva
          </Link>
          <Link href="/passport" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
            Passport
          </Link>
          <Link href="/research" className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-cyan-300 font-semibold">
            <FlaskConical className="w-3.5 h-3.5 text-purple-400" />
            Research
          </Link>
          <Link href="/verify" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            Verify
          </Link>

          {user && (
            <>
              {user.role === "CANDIDATE" && (
                <Link href="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-semibold text-white">
                  <LayoutDashboard className="w-3.5 h-3.5 text-cyan-400" />
                  Hub
                </Link>
              )}
              {user.role === "RECRUITER" && (
                <>
                  <Link href="/recruiter" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                    Recruiter
                  </Link>
                  <Link href="/recruiter/candidates" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    Talent
                  </Link>
                </>
              )}
            </>
          )}
        </nav>

        {/* User Auth Profile / CTA */}
        <div className="flex items-center space-x-3">
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-white">{user.firstName} {user.lastName}</p>
                <span className="inline-block px-2 py-0.5 text-[10px] rounded-full bg-navy-700 text-cyan-400 font-medium">
                  {user.role}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-gray-400 hover:text-white transition-colors border border-navy-700"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-navy-800 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium text-navy-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 px-4 py-2 rounded-lg font-semibold shadow-md shadow-cyan-500/10 transition-all hover:shadow-cyan-500/25"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
