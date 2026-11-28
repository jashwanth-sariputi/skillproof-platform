"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  ShieldCheck, 
  ArrowLeft, 
  Award, 
  Terminal, 
  GitBranch, 
  Cpu, 
  CheckCircle2, 
  Lock, 
  Calendar,
  FileCode2,
  ExternalLink
} from "lucide-react";

export default function CandidateEvidenceDetailPage() {
  const params = useParams();
  const candidateId = (params?.id as string) || "cand-alex-chen";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/recruiter/candidates"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Candidate Discovery
      </Link>

      {/* Candidate Profile Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold mb-2 border border-cyan-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Full Evidence Portfolio Verified</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white">Alex Chen</h1>
            <p className="text-sm text-gray-300 mt-1">
              Staff Software Engineer &middot; github.com/alexchen-dev
            </p>
          </div>

          <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 text-right">
            <span className="text-xs text-gray-400 block">ESIE Verified Index</span>
            <span className="text-3xl font-extrabold text-cyan-400">88.5%</span>
            <span className="text-xs text-emerald-400 block mt-0.5 font-medium">92% Confidence</span>
          </div>
        </div>
      </div>

      {/* Multi-Source Evidence Timeline */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          Multi-Source Evidence Breakdown
        </h2>

        {/* Source 1: Coding Assessment */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">Practical Coding Assessment: LRU Cache</h3>
            </div>
            <span className="text-xs font-bold text-emerald-400 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              100% Correctness &middot; Weight: 30%
            </span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Candidate implemented a dual doubly-linked list with hash map lookup in Python. Both public and hidden boundary test cases passed within 4ms execution time. Memory consumption: 14MB.
          </p>
          <div className="p-3 rounded-xl bg-navy-950 font-mono text-xs text-gray-400 border border-navy-800">
            Execution: Passed 10/10 test cases &middot; Time: O(1) &middot; Space: O(capacity)
          </div>
        </div>

        {/* Source 2: GitHub Repository AST Analysis */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white">Project Analysis: raft-distributed-consensus</h3>
            </div>
            <span className="text-xs font-bold text-purple-400 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
              Quality Score: 92% &middot; Weight: 30%
            </span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Verified 14 commits authored by candidate. Tree-sitter AST parser analyzed 1,840 lines of code across 8 modules.
          </p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 text-center">
              <span className="text-gray-400 block text-[10px]">Cyclomatic Complexity</span>
              <span className="text-white font-bold">2.4 (Low)</span>
            </div>
            <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 text-center">
              <span className="text-gray-400 block text-[10px]">Test Coverage</span>
              <span className="text-emerald-400 font-bold">87.5%</span>
            </div>
            <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 text-center">
              <span className="text-gray-400 block text-[10px]">AST Authenticity</span>
              <span className="text-cyan-400 font-bold">Verified Author</span>
            </div>
          </div>
        </div>

        {/* Source 3: Adaptive AI Viva */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">Adaptive AI Viva: Distributed Systems Defense</h3>
            </div>
            <span className="text-xs font-bold text-emerald-400 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              Viva Score: 88% &middot; Weight: 25%
            </span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Candidate responded to 3 dynamic questions on quorum replication, partition recovery, and linearizable read index trade-offs. Responses evaluated using standardized rubric criteria.
          </p>
          <div className="p-3 rounded-xl bg-navy-950 border border-navy-800 text-xs text-gray-300 space-y-1">
            <p className="font-semibold text-white">Evaluator Note:</p>
            <p className="text-gray-400">
              "Candidate clearly distinguished between leader leases and read-index heartbeats, demonstrating deep understanding of network partition split-brain edge cases."
            </p>
          </div>
        </div>

        {/* Cryptographic Digital Credential */}
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-emerald-500/30 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">Ed25519 Tamper-Proof Digital Credential</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Signature Valid
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-navy-950 font-mono text-xs text-cyan-400 break-all border border-navy-800">
            ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b
          </div>
        </div>
      </div>
    </div>
  );
}
