"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  GitBranch, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  FileCheck, 
  BarChart3,
  Layers
} from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"formula" | "radar" | "credential">("formula");

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-800/80 border border-cyan-500/30 text-cyan-300 text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Final-Year Research Platform &middot; ESIE Engine v1.0</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          "A certificate says what you completed. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
            SkillProof demonstrates what you can actually do.
          </span>"
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
          The research-backed, multi-source skill verification ecosystem. Replace credential inflation with continuous execution, GitHub analysis, and adaptive AI viva.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-navy-950 font-bold text-base shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all flex items-center gap-2"
          >
            Start Skill Verification
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/verify"
            className="px-6 py-3.5 rounded-xl bg-navy-800/90 hover:bg-navy-700/90 text-white font-medium text-base border border-navy-700 hover:border-cyan-500/40 transition-all flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Verify Digital Credential
          </Link>
        </div>

        {/* Live ESIE Research Showcase Card */}
        <div className="mt-16 max-w-4xl mx-auto rounded-2xl bg-navy-900/90 border border-navy-700/80 p-6 sm:p-8 text-left shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-navy-800 gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                Core Innovation &middot; Multi-Source Evidence Synthesis
              </span>
              <h2 className="text-xl font-bold text-white mt-1">
                Evidence-Based Skill Intelligence Engine (ESIE)
              </h2>
            </div>
            <div className="flex bg-navy-950 p-1 rounded-xl border border-navy-800 text-xs">
              <button
                onClick={() => setActiveTab("formula")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "formula" ? "bg-navy-800 text-cyan-400 font-medium" : "text-gray-400"
                }`}
              >
                Mathematical Model
              </button>
              <button
                onClick={() => setActiveTab("radar")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "radar" ? "bg-navy-800 text-emerald-400 font-medium" : "text-gray-400"
                }`}
              >
                Evidence Breakdown
              </button>
              <button
                onClick={() => setActiveTab("credential")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "credential" ? "bg-navy-800 text-purple-400 font-medium" : "text-gray-400"
                }`}
              >
                Ed25519 Credential
              </button>
            </div>
          </div>

          <div className="pt-6">
            {activeTab === "formula" && (
              <div className="space-y-4">
                <p className="text-sm text-gray-300 leading-relaxed">
                  Unlike traditional exams that output a single static score, SkillProof treats skill proficiency as a weighted Bayesian synthesis of heterogeneous signals with recency attenuation:
                </p>
                <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 font-mono text-xs sm:text-sm text-cyan-300 overflow-x-auto">
                  P(c, s) = [ Σ (w_i · r_i · q_i · S_i) ] / [ Σ (w_i · r_i · q_i) ]
                  <br />
                  Confidence C(c, s) = min(1.0, sqrt(N_sources / 4) · (1 - σ / 50) · Φ(depth))
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
                  <div className="p-3 rounded-lg bg-navy-800/60 border border-navy-700/50">
                    <span className="text-gray-400 block">Assessment</span>
                    <span className="text-white font-bold text-sm">30% Weight</span>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-800/60 border border-navy-700/50">
                    <span className="text-gray-400 block">Project Code</span>
                    <span className="text-white font-bold text-sm">30% Weight</span>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-800/60 border border-navy-700/50">
                    <span className="text-gray-400 block">Adaptive Viva</span>
                    <span className="text-white font-bold text-sm">25% Weight</span>
                  </div>
                  <div className="p-3 rounded-lg bg-navy-800/60 border border-navy-700/50">
                    <span className="text-gray-400 block">AST Hygiene</span>
                    <span className="text-white font-bold text-sm">15% Weight</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "radar" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Sample Verified Competency: Distributed Systems</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                    Confidence: 94% (Very High)
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Practical Coding: LRU Cache & Raft Node</span>
                      <span className="text-cyan-400 font-semibold">92%</span>
                    </div>
                    <div className="w-full bg-navy-950 rounded-full h-2">
                      <div className="bg-cyan-400 h-2 rounded-full" style={{ width: "92%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>GitHub Analysis: Verified 14 Commits on Microservice</span>
                      <span className="text-emerald-400 font-semibold">88%</span>
                    </div>
                    <div className="w-full bg-navy-950 rounded-full h-2">
                      <div className="bg-emerald-400 h-2 rounded-full" style={{ width: "88%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>AI Technical Viva: Fault Tolerance & Quorum Answers</span>
                      <span className="text-purple-400 font-semibold">85%</span>
                    </div>
                    <div className="w-full bg-navy-950 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: "85%" }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "credential" && (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400 font-mono">DID: did:skillproof:mainnet:issuer-01</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Cryptographically Valid
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Verified Competency in Algorithms & Data Structures (Advanced)
                  </p>
                  <p className="text-xs text-gray-400 font-mono break-all">
                    Signature: ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b
                  </p>
                </div>
                <div className="text-right">
                  <Link href="/verify" className="text-xs text-cyan-400 hover:underline">
                    Inspect in Public Verification Portal &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-navy-800/60">
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Architecture Designed for Research & Production
          </h3>
          <p className="text-sm text-gray-400 mt-2">
            Every layer addresses a critical vulnerability in current skill assessment practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-cyan-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 text-cyan-400">
              <Terminal className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Isolated Code Execution</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Untrusted code runs in disposable, resource-capped container workers with memory and CPU throttling, preventing host breaches.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Adaptive Technical Viva</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              AI evaluates conceptual understanding and architectural trade-offs using structured rubrics rather than black-box automated scoring.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Ed25519 Tamper-Proof Credentials</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Every credential is mathematically signed and verifiable by recruiters via public QR codes without exposing candidate private source code.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
