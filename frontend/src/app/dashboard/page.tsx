"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { 
  ShieldCheck, 
  Code2, 
  Award, 
  Cpu, 
  GitBranch, 
  ArrowUpRight, 
  Sparkles,
  TrendingUp,
  Clock,
  Layers,
  Target,
  CheckCircle2,
  Plus,
  Play,
  FileCheck2,
  BookOpen
} from "lucide-react";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  const [careerGoals, setCareerGoals] = useState<string[]>([
    "Staff Software Engineer",
    "Distributed Systems Architect",
  ]);
  const [targetSkills, setTargetSkills] = useState<string[]>([
    "Distributed Systems",
    "Python",
    "Algorithms & Data Structures",
  ]);
  const [newGoal, setNewGoal] = useState("");
  const [profileComplete, setProfileComplete] = useState(85);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-gray-400 text-sm">
        Loading SkillProof profile...
      </div>
    );
  }

  // Redirect recruiter to the Recruiter Portal if they navigate here
  if (user.role === "RECRUITER") {
    router.push("/recruiter");
    return null;
  }

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.trim() && !careerGoals.includes(newGoal.trim())) {
      setCareerGoals([...careerGoals, newGoal.trim()]);
      setNewGoal("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Candidate Verification Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {user.firstName} {user.lastName}
          </h1>
          <p className="text-sm text-gray-300">
            {user.candidate?.headline || "Full Stack & Distributed Systems Engineer"} &middot; github.com/alexchen-dev
          </p>
        </div>

        {/* Profile Completeness Pill */}
        <div className="p-4 rounded-xl bg-navy-950/80 border border-navy-800 space-y-1.5 w-full md:w-64">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400 font-medium">Profile Completeness</span>
            <span className="text-cyan-400 font-bold">{profileComplete}%</span>
          </div>
          <div className="w-full bg-navy-800 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${profileComplete}%` }}
            />
          </div>
          <p className="text-[10px] text-gray-500">Connect GitHub or complete Viva to reach 100%</p>
        </div>
      </div>

      {/* Target Skills & Career Goals Setting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Career Goals */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              Target Career Goals
            </h2>
            <span className="text-[11px] text-gray-400">Drives recommendations</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {careerGoals.map((goal) => (
              <span
                key={goal}
                className="px-3 py-1 rounded-lg bg-navy-950 border border-navy-700 text-xs text-white flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                {goal}
              </span>
            ))}
          </div>

          <form onSubmit={addGoal} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Add career goal (e.g. AI Infra Engineer)..."
              className="flex-1 bg-navy-950 border border-navy-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold border border-navy-700 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>
        </div>

        {/* Target Skills */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              Target Competencies
            </h2>
            <Link href="/skills" className="text-xs text-cyan-400 hover:underline">
              Browse Catalogue &rarr;
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {targetSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-lg bg-navy-950 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-emerald-400" />
                {skill}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-gray-400">
            Assessments in these categories update your public Skill Passport and match you to top recruiter searches.
          </p>
        </div>
      </div>

      {/* Grid Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Verified Competencies</span>
          <p className="text-2xl font-bold text-white">4 Skills</p>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Multi-source validated
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">ESIE Mean Confidence</span>
          <p className="text-2xl font-bold text-cyan-400">91.4%</p>
          <span className="text-[11px] text-gray-400">High statistical reliability</span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Evidence Records</span>
          <p className="text-2xl font-bold text-purple-400">12 Submissions</p>
          <span className="text-[11px] text-gray-400">Coding, Repo & Viva</span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Digital Credentials</span>
          <p className="text-2xl font-bold text-emerald-400">1 Issued</p>
          <span className="text-[11px] text-gray-400">Ed25519 Tamper-Proof</span>
        </div>
      </div>

      {/* Main Content: Verified Skills & Recommended Assessments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Verified Skills */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                Verified Competencies & ESIE Scores
              </h2>
              <span className="text-xs text-gray-400">Sorted by Evidence Depth</span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Algorithms & Data Structures</h3>
                    <p className="text-xs text-gray-400">Computer Science &middot; LRU Cache, Balanced BSTs, Flow</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-cyan-400">88.5%</span>
                    <span className="text-[11px] text-gray-400 block">Confidence: 92%</span>
                  </div>
                </div>
                <div className="w-full bg-navy-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-2 rounded-full" style={{ width: "88.5%" }} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Distributed Systems & Consensus</h3>
                    <p className="text-xs text-gray-400">System Architecture &middot; Raft, Vector clocks, Quorum</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-cyan-400">84.0%</span>
                    <span className="text-[11px] text-gray-400 block">Confidence: 89%</span>
                  </div>
                </div>
                <div className="w-full bg-navy-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-2 rounded-full" style={{ width: "84%" }} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Python Core & Concurrency</h3>
                    <p className="text-xs text-gray-400">Programming &middot; AsyncIO, Memory model, Metaclasses</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-cyan-400">91.0%</span>
                    <span className="text-[11px] text-gray-400 block">Confidence: 95%</span>
                  </div>
                </div>
                <div className="w-full bg-navy-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-2 rounded-full" style={{ width: "91%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Recommended Assessments & Credentials */}
        <div className="space-y-6">
          {/* Recommended Assessments */}
          <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Play className="w-4 h-4 text-cyan-400" />
              Recommended Next Assessments
            </h2>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800 hover:border-cyan-500/40 transition-colors space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Raft Consensus Node</span>
                  <span className="text-[10px] text-cyan-400">Advanced</span>
                </div>
                <p className="text-[11px] text-gray-400">Target: Distributed Systems</p>
                <div className="pt-2">
                  <Link
                    href="/skills/distributed-systems"
                    className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    Start Coding Challenge &rarr;
                  </Link>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800 hover:border-emerald-500/40 transition-colors space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Adaptive AI Viva: Concurrency</span>
                  <span className="text-[10px] text-emerald-400">15 mins</span>
                </div>
                <p className="text-[11px] text-gray-400">Boosts Confidence from 89% &rarr; 95%</p>
                <div className="pt-2">
                  <Link
                    href="/skills/python"
                    className="text-xs font-semibold text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    Launch Technical Viva &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Active Credential Card */}
          <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              Active Digital Credential
            </h2>
            <div className="p-4 rounded-xl bg-gradient-to-br from-navy-950 to-navy-900 border border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Ed25519 Verified
                </span>
                <span className="text-xs text-gray-400">Nov 2026</span>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Algorithms & Data Structures</p>
                <p className="text-xs text-gray-400">Level: Advanced (Score: 88.5)</p>
              </div>
              <div className="pt-2 border-t border-navy-800">
                <Link
                  href="/verify"
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1"
                >
                  Inspect Verification Hash <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
