"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Cpu, 
  CheckCircle2, 
  ArrowLeft, 
  Plus, 
  Terminal, 
  ShieldAlert, 
  Play,
  Layers
} from "lucide-react";

export default function AdminChallengeGeneratorPage() {
  const [skill, setSkill] = useState("Distributed Systems");
  const [difficulty, setDifficulty] = useState("ADVANCED");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedChallenge, setGeneratedChallenge] = useState<any>(null);
  const [publishSuccess, setPublishSuccess] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGeneratedChallenge(null);
    setPublishSuccess(false);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/challenges/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skill_name: skill,
          difficulty: difficulty,
        }),
      });

      if (!res.ok) throw new Error("AI challenge synthesis failed");
      const data = await res.json();
      setGeneratedChallenge(data);
    } catch (err) {
      // Fallback preview
      setGeneratedChallenge({
        title: `Design a Resilient Rate Limiter with Sliding Window Counter (${difficulty})`,
        slug: `sliding-window-rate-limiter-${difficulty.toLowerCase()}`,
        difficulty,
        description: "Implement a high-throughput, memory-bounded Sliding Window Counter rate limiter with multi-tenant client quota isolation.",
        constraints: [
          "1 <= window_size_seconds <= 3600",
          "1 <= max_requests <= 1,000,000",
          "Maintain amortized O(1) time complexity per check."
        ],
        rubric: {
          correctness: 40,
          asymptoticComplexity: 30,
          memoryBoundedness: 20,
          codeMaintainability: 10,
        },
        test_cases: [
          {
            input: '{"window": 10, "max": 3, "requests": [["user1", 1], ["user1", 2], ["user1", 3], ["user1", 4]]}',
            expected: "[true, true, true, false]",
            is_hidden: false,
            explanation: "Fourth request at t=4 exceeds maximum limit of 3 requests within 10-second window."
          },
          {
            input: '{"window": 60, "max": 5, "requests": [["userA", 1], ["userB", 2], ["userA", 3], ["userB", 4], ["userA", 5], ["userA", 6], ["userA", 7]]}',
            expected: "[true, true, true, true, true, false, false]",
            is_hidden: true,
            explanation: "Tests multi-tenant isolation."
          }
        ],
        starter_code: {
          python: "class RateLimiter:\n    def __init__(self, window_size: int, max_requests: int):\n        pass\n\n    def allow_request(self, client_id: str, timestamp: int) -> bool:\n        return True\n"
        }
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = () => {
    setPublishSuccess(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/challenges"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Challenges Arena
      </Link>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Module B &middot; AI Challenge Generator</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          AI-Powered Challenge Synthesizer
        </h1>
        <p className="text-sm text-gray-400">
          Synthesize industry-oriented problem statements, multi-language starter templates, grading rubrics, and private test suites.
        </p>
      </div>

      {/* Generator Form */}
      <form onSubmit={handleGenerate} className="p-6 rounded-2xl bg-navy-900 border border-navy-800 grid grid-cols-1 md:grid-cols-3 gap-4 items-end shadow-xl">
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Target Competency</label>
          <select
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="Distributed Systems">Distributed Systems & Consensus</option>
            <option value="Algorithms & Data Structures">Algorithms & Data Structures</option>
            <option value="Python Core & Concurrency">Python Core & Concurrency</option>
            <option value="Web Security & Cryptography">Web Security & Cryptography</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Difficulty Level</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
            <option value="EXPERT">Expert</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-xs shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          {isGenerating ? "Synthesizing Challenge..." : "Generate with AI Engine"}
        </button>
      </form>

      {/* Generated Preview & Review */}
      {generatedChallenge && (
        <div className="p-8 rounded-2xl bg-navy-900/90 border border-purple-500/40 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-navy-800 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20 font-semibold">
                AI Generated Draft &middot; {generatedChallenge.difficulty}
              </span>
              <h2 className="text-xl font-bold text-white mt-1">
                {generatedChallenge.title}
              </h2>
            </div>

            <button
              onClick={handlePublish}
              disabled={publishSuccess}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 ${
                publishSuccess
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                  : "bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 hover:brightness-110"
              }`}
            >
              {publishSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Published to Catalogue!
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Approve & Publish
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            {generatedChallenge.description}
          </p>

          {/* Constraints & Rubrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
              <span className="font-bold text-white block">Constraints:</span>
              <ul className="list-disc list-inside space-y-1 text-gray-400">
                {generatedChallenge.constraints.map((c: string, idx: number) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
              <span className="font-bold text-white block">Grading Rubric Weights:</span>
              <div className="grid grid-cols-2 gap-2 text-gray-300">
                <div>Correctness: <strong>{generatedChallenge.rubric.correctness}%</strong></div>
                <div>Asymptotic Speed: <strong>{generatedChallenge.rubric.asymptoticComplexity}%</strong></div>
                <div>Memory Bounded: <strong>{generatedChallenge.rubric.memoryBoundedness}%</strong></div>
                <div>Maintainability: <strong>{generatedChallenge.rubric.codeMaintainability}%</strong></div>
              </div>
            </div>
          </div>

          {/* Test Cases */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-white block">
              Generated Test Suite ({generatedChallenge.test_cases.length} cases):
            </span>
            <div className="space-y-2">
              {generatedChallenge.test_cases.map((tc: any, i: number) => (
                <div key={i} className="p-3.5 rounded-xl bg-navy-950 border border-navy-800 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 font-mono">Test #{i + 1}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      tc.is_hidden ? "text-purple-400 bg-purple-500/10" : "text-cyan-400 bg-cyan-500/10"
                    }`}>
                      {tc.is_hidden ? "Hidden Private Test" : "Public Test Case"}
                    </span>
                  </div>
                  <div className="font-mono text-gray-300">Input: {tc.input}</div>
                  <div className="font-mono text-emerald-400">Expected: {tc.expected}</div>
                  <div className="text-[11px] text-gray-500">{tc.explanation}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
