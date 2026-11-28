"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  AlertCircle, 
  Play, 
  Calendar,
  Sparkles,
  BookOpen
} from "lucide-react";

interface CompetencyGap {
  skillName: string;
  slug: string;
  benchmarkScore: number;
  currentScore: number;
  currentConfidence: number;
  gap: number;
  isFulfilled: boolean;
  actionRequired: string;
}

export default function SkillGapPage() {
  const [targetRole, setTargetRole] = useState("distributed-systems-architect");

  const gapData: Record<string, { title: string; readiness: number; items: CompetencyGap[] }> = {
    "distributed-systems-architect": {
      title: "Distributed Systems Architect",
      readiness: 75,
      items: [
        {
          skillName: "Distributed Systems & Consensus",
          slug: "distributed-systems",
          benchmarkScore: 85,
          currentScore: 84.0,
          currentConfidence: 0.89,
          gap: 1.0,
          isFulfilled: true,
          actionRequired: "Complete 1 additional Viva defense to elevate confidence to 95%",
        },
        {
          skillName: "Algorithms & Data Structures",
          slug: "algorithms-data-structures",
          benchmarkScore: 80,
          currentScore: 88.5,
          currentConfidence: 0.92,
          gap: 0,
          isFulfilled: true,
          actionRequired: "Benchmark exceeded. Digital credential earned.",
        },
        {
          skillName: "Python Core & Concurrency",
          slug: "python",
          benchmarkScore: 80,
          currentScore: 91.0,
          currentConfidence: 0.95,
          gap: 0,
          isFulfilled: true,
          actionRequired: "Benchmark exceeded.",
        },
        {
          skillName: "Web Security & Cryptography",
          slug: "web-security-cryptography",
          benchmarkScore: 75,
          currentScore: 62.0,
          currentConfidence: 0.70,
          gap: 13.0,
          isFulfilled: false,
          actionRequired: "Complete Ed25519 digital signature & timing attack challenge.",
        },
      ],
    },
    "staff-software-engineer": {
      title: "Staff Full Stack Software Engineer",
      readiness: 85,
      items: [
        {
          skillName: "Algorithms & Data Structures",
          slug: "algorithms-data-structures",
          benchmarkScore: 85,
          currentScore: 88.5,
          currentConfidence: 0.92,
          gap: 0,
          isFulfilled: true,
          actionRequired: "Benchmark satisfied.",
        },
        {
          skillName: "TypeScript & Type-Level Design",
          slug: "typescript",
          benchmarkScore: 85,
          currentScore: 86.0,
          currentConfidence: 0.88,
          gap: 0,
          isFulfilled: true,
          actionRequired: "Benchmark satisfied.",
        },
        {
          skillName: "Distributed Systems & Consensus",
          slug: "distributed-systems",
          benchmarkScore: 75,
          currentScore: 84.0,
          currentConfidence: 0.89,
          gap: 0,
          isFulfilled: true,
          actionRequired: "Benchmark satisfied.",
        },
      ],
    },
  };

  const currentRoleData = gapData[targetRole] || gapData["distributed-systems-architect"];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <Target className="w-3.5 h-3.5" />
            <span>Module K &middot; Personalized Skill Gap Analyzer</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Skill Gap & Learning Roadmap
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Compare your verified multi-source ESIE profile against target career roles to discover exact competency gaps and recommended actions.
          </p>
        </div>

        {/* Role Selector */}
        <div className="w-full md:w-72">
          <label className="block text-xs font-medium text-gray-400 mb-1">Target Career Role</label>
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="distributed-systems-architect">Distributed Systems Architect</option>
            <option value="staff-software-engineer">Staff Full Stack Software Engineer</option>
          </select>
        </div>
      </div>

      {/* Role Readiness Summary Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold font-mono">
            Readiness Assessment
          </span>
          <h2 className="text-2xl font-bold text-white">{currentRoleData.title}</h2>
          <p className="text-xs text-gray-300 max-w-lg">
            Based on your verified coding submissions, GitHub repositories, and AI viva defense.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 text-center min-w-[140px]">
          <span className="text-xs text-gray-400 block">Overall Readiness</span>
          <span className="text-3xl font-extrabold text-emerald-400">
            {currentRoleData.readiness}%
          </span>
          <span className="text-[10px] text-gray-400 block mt-0.5">3 of 4 Competencies Met</span>
        </div>
      </div>

      {/* Gap Analysis Matrix */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Competency Requirements vs Current Verified Scores</h3>

        <div className="space-y-4">
          {currentRoleData.items.map((item) => (
            <div
              key={item.skillName}
              className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-3 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">{item.skillName}</h4>
                  <p className="text-xs text-gray-400">{item.actionRequired}</p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <div>
                    <span className="text-gray-400 block text-[10px]">Target Score</span>
                    <span className="text-white font-bold">{item.benchmarkScore}%</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">Your Score</span>
                    <span className={item.isFulfilled ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                      {item.currentScore}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">Status</span>
                    {item.isFulfilled ? (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Met
                      </span>
                    ) : (
                      <span className="text-amber-400 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> -{item.gap}% Gap
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress Bar Comparison */}
              <div className="space-y-1">
                <div className="w-full bg-navy-950 rounded-full h-2 overflow-hidden flex">
                  <div
                    className={item.isFulfilled ? "bg-emerald-400" : "bg-amber-400"}
                    style={{ width: `${item.currentScore}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable Learning & Verification Roadmap */}
      <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Play className="w-4 h-4 text-cyan-400" />
          Recommended Next Steps to Bridge Gaps
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
            <span className="text-xs font-mono text-cyan-400 font-bold">Step 1 &middot; Challenge Practice</span>
            <p className="text-xs text-white font-semibold">
              Complete Web Security & Cryptography Assessment
            </p>
            <p className="text-[11px] text-gray-400">
              Bridges the 13% gap in Web Security to unlock 100% role readiness.
            </p>
            <div className="pt-2">
              <Link
                href="/skills/web-security-cryptography"
                className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
              >
                Launch Assessment &rarr;
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold">Step 2 &middot; AI Viva Elevation</span>
            <p className="text-xs text-white font-semibold">
              Complete AI Viva for Distributed Systems
            </p>
            <p className="text-[11px] text-gray-400">
              Elevates your measurement confidence from 89% to 95%+, unlocking the Senior Credential badge.
            </p>
            <div className="pt-2">
              <Link
                href="/viva"
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
              >
                Launch Viva Defense &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
