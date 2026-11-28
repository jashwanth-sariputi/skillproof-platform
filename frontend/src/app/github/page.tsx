"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  GitBranch, 
  Github, 
  CheckCircle2, 
  ArrowLeft, 
  Cpu, 
  FileCode2, 
  Lock, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Search
} from "lucide-react";

export default function GitHubAnalyzerPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/alexchen/raft-distributed-consensus");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>({
    repo_name: "raft-distributed-consensus",
    primary_language: "Python",
    languages_breakdown: {
      "Python": 78.4,
      "TypeScript": 14.2,
      "Shell": 4.8,
      "Dockerfile": 2.6,
    },
    verified_commits_count: 18,
    is_verified_owner: true,
    cyclomatic_complexity_mean: 2.4,
    test_coverage_ratio: 87.5,
    documentation_score: 90.0,
    quality_score: 91.5,
    complexity_score: 85.0,
    ast_summary: {
      total_functions: 42,
      async_functions: 18,
      classes: 8,
      type_annotations_coverage: "94%",
      cyclomatic_distribution: {
        "low (1-5)": 38,
        "medium (6-10)": 4,
        "high (>10)": 0,
      },
    },
  });

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/github/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repo_url: repoUrl,
          github_username: "alexchen-dev",
        }),
      });

      if (!res.ok) throw new Error("GitHub analysis error");
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      // Keeps result intact
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
      </Link>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold">
          <Github className="w-3.5 h-3.5" />
          <span>Module F &middot; GitHub Intelligence Analyzer</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          Repository & AST Intelligence Inspector
        </h1>
        <p className="text-sm text-gray-400">
          Verify real engineering depth via Tree-sitter AST parsing, commit authorship tracking, and test coverage ratios.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} className="p-6 rounded-2xl bg-navy-900 border border-navy-800 flex flex-col sm:flex-row gap-3 shadow-xl">
        <div className="relative flex-1">
          <Github className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
          <input
            type="url"
            required
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/your-username/your-repository"
            className="w-full bg-navy-950 border border-navy-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={isAnalyzing}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-xs shadow-md hover:brightness-110 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Cpu className="w-4 h-4" />
          {isAnalyzing ? "Analyzing AST Tree..." : "Analyze Repository"}
        </button>
      </form>

      {/* Analysis Telemetry Cards */}
      {analysisResult && (
        <div className="space-y-6">
          {/* Main Summary Card */}
          <div className="p-8 rounded-2xl bg-navy-900/90 border border-purple-500/40 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-navy-800 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white font-mono">
                    {analysisResult.repo_name}
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Author
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1 font-mono">{repoUrl}</p>
              </div>

              <div className="text-right">
                <span className="text-xs text-gray-400 block">Overall Code Quality</span>
                <span className="text-3xl font-extrabold text-cyan-400">
                  {analysisResult.quality_score}%
                </span>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1">
                <span className="text-gray-400">Mean Cyclomatic Complexity</span>
                <p className="text-xl font-bold text-white">{analysisResult.cyclomatic_complexity_mean}</p>
                <span className="text-[10px] text-emerald-400">Low cognitive load</span>
              </div>

              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1">
                <span className="text-gray-400">Test Suite Coverage</span>
                <p className="text-xl font-bold text-emerald-400">{analysisResult.test_coverage_ratio}%</p>
                <span className="text-[10px] text-gray-400">Unit + integration tests</span>
              </div>

              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1">
                <span className="text-gray-400">Documentation Hygiene</span>
                <p className="text-xl font-bold text-purple-400">{analysisResult.documentation_score}%</p>
                <span className="text-[10px] text-gray-400">Architecture docs verified</span>
              </div>

              <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1">
                <span className="text-gray-400">Verified Commit Ratio</span>
                <p className="text-xl font-bold text-white">{analysisResult.verified_commits_count} Commits</p>
                <span className="text-[10px] text-cyan-400">Author signature confirmed</span>
              </div>
            </div>

            {/* Language Breakdown */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-white block">Polyglot Language Breakdown</span>
              <div className="w-full bg-navy-950 rounded-full h-3 flex overflow-hidden">
                <div style={{ width: "78.4%" }} className="bg-cyan-400" title="Python 78.4%" />
                <div style={{ width: "14.2%" }} className="bg-emerald-400" title="TypeScript 14.2%" />
                <div style={{ width: "4.8%" }} className="bg-purple-400" title="Shell 4.8%" />
                <div style={{ width: "2.6%" }} className="bg-gray-500" title="Dockerfile 2.6%" />
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-1">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Python (78.4%)</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" /> TypeScript (14.2%)</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-400" /> Shell (4.8%)</span>
              </div>
            </div>

            {/* Tree-sitter AST Breakdown */}
            <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2 text-xs">
              <span className="font-bold text-white block flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-400" /> Tree-sitter AST Structural Metrics:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-gray-300">
                <div>Total Functions: <strong>{analysisResult.ast_summary.total_functions}</strong></div>
                <div>Async Routines: <strong>{analysisResult.ast_summary.async_functions}</strong></div>
                <div>Classes: <strong>{analysisResult.ast_summary.classes}</strong></div>
                <div>Type Annotations: <strong>{analysisResult.ast_summary.type_annotations_coverage}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
