"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Code2, 
  Terminal, 
  Search, 
  Filter, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Layers,
  CheckCircle2
} from "lucide-react";

interface ChallengeCard {
  id: string;
  title: string;
  slug: string;
  skillName: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
  description: string;
  timeLimitMin: number;
  testCaseCount: number;
  languages: string[];
}

const CHALLENGES: ChallengeCard[] = [
  {
    id: "ch-1",
    title: "Design an LRU Cache with O(1) Operations",
    slug: "lru-cache-implementation",
    skillName: "Algorithms & Data Structures",
    difficulty: "INTERMEDIATE",
    description: "Implement a Least Recently Used cache supporting get(key) and put(key, value) in strict O(1) amortized time complexity.",
    timeLimitMin: 45,
    testCaseCount: 10,
    languages: ["python", "typescript", "javascript"],
  },
  {
    id: "ch-2",
    title: "Sliding Window Counter Rate Limiter",
    slug: "sliding-window-rate-limiter-advanced",
    skillName: "Distributed Systems & Consensus",
    difficulty: "ADVANCED",
    description: "Design a memory-bounded sliding window counter rate limiter handling high concurrent traffic with multi-tenant client quota isolation.",
    timeLimitMin: 60,
    testCaseCount: 8,
    languages: ["python", "typescript", "javascript"],
  },
  {
    id: "ch-3",
    title: "Implement Raft Heartbeat & Term Progression",
    slug: "raft-heartbeat-term-progression",
    skillName: "Distributed Systems & Consensus",
    difficulty: "EXPERT",
    description: "Construct the leader election and append-entries heartbeat state machine for a Raft consensus node under network partition conditions.",
    timeLimitMin: 90,
    testCaseCount: 14,
    languages: ["python", "typescript"],
  },
];

export default function ChallengesPage() {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("ALL");

  const filtered = CHALLENGES.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.skillName.toLowerCase().includes(search.toLowerCase());
    const matchesDiff = difficultyFilter === "ALL" || c.difficulty === difficultyFilter;
    return matchesSearch && matchesDiff;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Isolated Sandbox Assessment Arena</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Coding Challenges & Practical Scenarios
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Prove your competencies through automated test-driven challenges executed inside isolated, resource-capped worker environments.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search challenges by topic..."
            className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Difficulty Tabs */}
      <div className="flex gap-2">
        {["ALL", "INTERMEDIATE", "ADVANCED", "EXPERT"].map((diff) => (
          <button
            key={diff}
            onClick={() => setDifficultyFilter(diff)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              difficultyFilter === diff
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                : "bg-navy-900 text-gray-400 border border-navy-800 hover:border-navy-700"
            }`}
          >
            {diff}
          </button>
        ))}
      </div>

      {/* Challenge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-200 group shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  {c.skillName}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    c.difficulty === "EXPERT"
                      ? "text-red-400 border-red-500/30 bg-red-500/10"
                      : c.difficulty === "ADVANCED"
                      ? "text-purple-400 border-purple-500/30 bg-purple-500/10"
                      : "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                  }`}
                >
                  {c.difficulty}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  {c.description}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-400 pt-2 border-t border-navy-800">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-500" /> {c.timeLimitMin} mins
                </span>
                <span>{c.testCaseCount} Test Cases</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-navy-800 flex items-center justify-between">
              <span className="text-[11px] text-gray-400">
                {c.languages.join(", ")}
              </span>
              <Link
                href={`/workspace/${c.slug}`}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-xs shadow-md hover:brightness-110 flex items-center gap-1 transition-all"
              >
                Open Workspace <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
