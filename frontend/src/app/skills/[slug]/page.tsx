"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  ShieldCheck, 
  Code2, 
  GitFork, 
  ArrowLeft, 
  CheckCircle2, 
  Terminal, 
  Sparkles, 
  Cpu,
  Layers
} from "lucide-react";

export default function SkillDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "distributed-systems";

  const skillInfo = {
    name: "Distributed Systems & Consensus",
    slug: slug,
    category: "System Architecture",
    description: "Design and implement fault-tolerant, horizontally scalable distributed state machines. Verifies mastery of consensus algorithms, replication logs, partition tolerance, and linearizability.",
    prerequisites: ["Algorithms & Data Structures", "Concurrency in Modern Languages"],
    relatedSkills: ["API Design & Microservices", "Operating Systems", "Cloud Infrastructure"],
    challenges: [
      {
        id: "c1",
        title: "Implement Raft Leader Election & Heartbeats",
        difficulty: "Advanced",
        timeLimit: "90 mins",
        languages: ["Python", "Go", "TypeScript"],
      },
      {
        id: "c2",
        title: "Build a Partition-Tolerant Distributed Key-Value Store",
        difficulty: "Expert",
        timeLimit: "120 mins",
        languages: ["Python", "Rust", "TypeScript"],
      },
      {
        id: "c3",
        title: "Design an LRU Cache with O(1) Operations",
        difficulty: "Intermediate",
        timeLimit: "45 mins",
        languages: ["Python", "TypeScript", "Java", "C++"],
      },
    ],
    esieWeightDistribution: {
      codingAssessment: "30%",
      projectEvidence: "30%",
      technicalViva: "25%",
      astCodeQuality: "15%",
    },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/skills"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Skills Catalogue
      </Link>

      {/* Main Skill Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            {skillInfo.category}
          </span>
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> ESIE Verification Active
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          {skillInfo.name}
        </h1>
        <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
          {skillInfo.description}
        </p>

        <div className="pt-2 flex flex-wrap gap-4 text-xs text-gray-400 border-t border-navy-800">
          <div>
            <span className="text-gray-500 block">Prerequisites:</span>
            <span className="text-white font-medium">{skillInfo.prerequisites.join(", ")}</span>
          </div>
          <div>
            <span className="text-gray-500 block">Related Competencies:</span>
            <span className="text-white font-medium">{skillInfo.relatedSkills.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* ESIE Evaluation Rubric Overview */}
      <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          Multi-Source Evidence Verification Model for {skillInfo.name}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800">
            <span className="text-gray-400 block mb-1">Coding Assessment</span>
            <span className="text-white font-bold text-base">{skillInfo.esieWeightDistribution.codingAssessment}</span>
            <span className="text-[10px] text-gray-500 block mt-1">Automated test suites</span>
          </div>
          <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800">
            <span className="text-gray-400 block mb-1">Project Evidence</span>
            <span className="text-white font-bold text-base">{skillInfo.esieWeightDistribution.projectEvidence}</span>
            <span className="text-[10px] text-gray-500 block mt-1">Verified GitHub repos</span>
          </div>
          <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800">
            <span className="text-gray-400 block mb-1">Adaptive Viva</span>
            <span className="text-white font-bold text-base">{skillInfo.esieWeightDistribution.technicalViva}</span>
            <span className="text-[10px] text-gray-500 block mt-1">AI interactive defense</span>
          </div>
          <div className="p-3.5 rounded-xl bg-navy-950 border border-navy-800">
            <span className="text-gray-400 block mb-1">AST Code Quality</span>
            <span className="text-white font-bold text-base">{skillInfo.esieWeightDistribution.astCodeQuality}</span>
            <span className="text-[10px] text-gray-500 block mt-1">Cyclomatic & hygiene</span>
          </div>
        </div>
      </div>

      {/* Available Challenges */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-400" />
            Verification Challenges & Practical Scenarios
          </h2>
          <span className="text-xs text-gray-400">Deterministic automated evaluation</span>
        </div>

        <div className="space-y-3">
          {skillInfo.challenges.map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-cyan-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">{c.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-navy-950 text-cyan-400 border border-navy-700">
                    {c.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>Time limit: {c.timeLimit}</span>
                  <span>Supported: {c.languages.join(", ")}</span>
                </div>
              </div>

              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-xs shadow-md hover:brightness-110 transition-all text-center"
              >
                Start Challenge
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
