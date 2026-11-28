"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Search, 
  Filter, 
  Users, 
  Award, 
  ShieldCheck, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  SlidersHorizontal,
  Layers,
  Sparkles
} from "lucide-react";

interface CandidateResult {
  id: string;
  name: string;
  headline: string;
  github: string;
  overallScore: number;
  confidence: number;
  topSkills: { name: string; score: number; confidence: number }[];
  credentialsCount: number;
  evidenceCount: number;
}

const TALENT_POOL: CandidateResult[] = [
  {
    id: "cand-alex-chen",
    name: "Alex Chen",
    headline: "Staff Software Engineer & Distributed Systems Architect",
    github: "alexchen-dev",
    overallScore: 88.5,
    confidence: 0.92,
    topSkills: [
      { name: "Algorithms & Data Structures", score: 88.5, confidence: 0.92 },
      { name: "Distributed Systems & Consensus", score: 84.0, confidence: 0.89 },
      { name: "Python Core & Concurrency", score: 91.0, confidence: 0.95 },
    ],
    credentialsCount: 1,
    evidenceCount: 12,
  },
  {
    id: "cand-maya-patel",
    name: "Maya Patel",
    headline: "Principal Systems Infrastructure Engineer",
    github: "mayapatel-sys",
    overallScore: 92.0,
    confidence: 0.94,
    topSkills: [
      { name: "Distributed Systems & Consensus", score: 94.5, confidence: 0.96 },
      { name: "Algorithms & Data Structures", score: 89.0, confidence: 0.91 },
      { name: "Web Security & Cryptography", score: 87.0, confidence: 0.88 },
    ],
    credentialsCount: 2,
    evidenceCount: 16,
  },
  {
    id: "cand-marcus-vance",
    name: "Marcus Vance",
    headline: "Full Stack & Microservices Developer",
    github: "marcus-v",
    overallScore: 82.0,
    confidence: 0.85,
    topSkills: [
      { name: "TypeScript & Type-Level Design", score: 86.0, confidence: 0.88 },
      { name: "API Design & Microservices", score: 83.5, confidence: 0.84 },
    ],
    credentialsCount: 1,
    evidenceCount: 8,
  },
];

export default function CandidateDiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All Skills");
  const [minProficiency, setMinProficiency] = useState(70);
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>(["cand-alex-chen", "cand-maya-patel"]);

  const filteredCandidates = TALENT_POOL.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.headline.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSkill =
      selectedSkill === "All Skills" ||
      c.topSkills.some((s) => s.name.toLowerCase().includes(selectedSkill.toLowerCase()));
    const matchesScore = c.overallScore >= minProficiency;
    return matchesSearch && matchesSkill && matchesScore;
  });

  const toggleCompare = (id: string) => {
    if (selectedForCompare.includes(id)) {
      setSelectedForCompare(selectedForCompare.filter((cid) => cid !== id));
    } else {
      setSelectedForCompare([...selectedForCompare, id]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Evidence-Based Candidate Search</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Verified Talent Discovery
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Rank and filter candidates by actual competency distributions rather than keywords on static resumes.
          </p>
        </div>

        {/* Comparison Dock Pill */}
        {selectedForCompare.length > 0 && (
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-navy-900 border border-cyan-500/40 shadow-xl">
            <span className="text-xs text-gray-300">
              <strong className="text-cyan-400">{selectedForCompare.length}</strong> selected for comparison
            </span>
            <Link
              href="/recruiter/compare"
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-xs shadow-md hover:brightness-110 transition-all flex items-center gap-1"
            >
              Compare Matrix &rarr;
            </Link>
          </div>
        )}
      </div>

      {/* Filter Toolbar */}
      <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by candidate name or headline..."
            className="w-full bg-navy-950 border border-navy-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Skill Selector */}
        <div>
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="All Skills">All Skills</option>
            <option value="Distributed Systems">Distributed Systems & Consensus</option>
            <option value="Algorithms">Algorithms & Data Structures</option>
            <option value="Python">Python Core & Concurrency</option>
            <option value="TypeScript">TypeScript & Type-Level Design</option>
          </select>
        </div>

        {/* Min Score Slider */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 whitespace-nowrap">Min Score:</span>
          <input
            type="range"
            min={50}
            max={95}
            value={minProficiency}
            onChange={(e) => setMinProficiency(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <span className="text-xs font-bold text-cyan-400 w-8">{minProficiency}%</span>
        </div>
      </div>

      {/* Candidate Result Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filteredCandidates.map((c) => (
          <div
            key={c.id}
            className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-cyan-500/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl"
          >
            <div className="space-y-3 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    {c.name}
                    <span className="text-xs font-mono text-gray-400 font-normal">
                      (@{c.github})
                    </span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">{c.headline}</p>
                </div>

                <div className="text-right">
                  <span className="text-xl font-extrabold text-cyan-400">{c.overallScore}%</span>
                  <span className="text-[11px] text-gray-400 block">
                    Conf: {c.confidence * 100}%
                  </span>
                </div>
              </div>

              {/* Top Verified Skills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {c.topSkills.map((s) => (
                  <div key={s.name} className="p-2.5 rounded-xl bg-navy-950 border border-navy-800 space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-gray-300 font-medium truncate">{s.name}</span>
                      <span className="text-emerald-400 font-bold">{s.score}%</span>
                    </div>
                    <div className="w-full bg-navy-850 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-1.5 rounded-full"
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions & Compare Checkbox */}
            <div className="flex lg:flex-col items-center justify-between lg:justify-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-navy-800 lg:pl-6">
              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedForCompare.includes(c.id)}
                  onChange={() => toggleCompare(c.id)}
                  className="rounded border-navy-700 text-cyan-500 focus:ring-0 cursor-pointer"
                />
                <span>Select to Compare</span>
              </label>

              <Link
                href={`/recruiter/candidates/${c.id}`}
                className="px-4 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold border border-navy-700 hover:border-cyan-400/50 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                Inspect Evidence <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
