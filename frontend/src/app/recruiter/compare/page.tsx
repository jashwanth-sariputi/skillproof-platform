"use client";

import Link from "next/link";
import { 
  ShieldCheck, 
  ArrowLeft, 
  Users, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  XCircle,
  Cpu
} from "lucide-react";

export default function CandidateComparisonPage() {
  const candidates = [
    {
      id: "cand-alex-chen",
      name: "Alex Chen",
      headline: "Staff Systems Engineer",
      overallScore: 88.5,
      confidence: 0.92,
      credentials: 1,
      skills: {
        "Distributed Systems & Consensus": { score: 84.0, conf: 0.89 },
        "Algorithms & Data Structures": { score: 88.5, conf: 0.92 },
        "Python Core & Concurrency": { score: 91.0, conf: 0.95 },
        "Web Security & Cryptography": { score: 72.0, conf: 0.78 },
      },
      vivaGrade: "Exceptional (88%)",
      repoCoverage: "87.5% test coverage",
    },
    {
      id: "cand-maya-patel",
      name: "Maya Patel",
      headline: "Principal Systems Infrastructure",
      overallScore: 92.0,
      confidence: 0.94,
      credentials: 2,
      skills: {
        "Distributed Systems & Consensus": { score: 94.5, conf: 0.96 },
        "Algorithms & Data Structures": { score: 89.0, conf: 0.91 },
        "Python Core & Concurrency": { score: 86.0, conf: 0.90 },
        "Web Security & Cryptography": { score: 87.0, conf: 0.88 },
      },
      vivaGrade: "Outstanding (94%)",
      repoCoverage: "92.0% test coverage",
    },
  ];

  const skillKeys = [
    "Distributed Systems & Consensus",
    "Algorithms & Data Structures",
    "Python Core & Concurrency",
    "Web Security & Cryptography",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/recruiter/candidates"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Candidate Discovery
      </Link>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>Side-by-Side Competency Matrix</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          Candidate Competency Comparison
        </h1>
        <p className="text-sm text-gray-400">
          Compare multi-source evidence, ESIE verified scores, and confidence intervals side-by-side.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-navy-800 bg-navy-900/90 shadow-2xl">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-navy-800 bg-navy-950/60">
              <th className="p-5 font-bold text-gray-300 w-1/3">Evaluation Criterion</th>
              {candidates.map((cand) => (
                <th key={cand.id} className="p-5 font-bold text-white w-1/3">
                  <div className="space-y-1">
                    <p className="text-base text-cyan-300">{cand.name}</p>
                    <p className="text-xs text-gray-400 font-normal">{cand.headline}</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800 text-xs">
            {/* Overall Score Row */}
            <tr className="bg-navy-950/40 font-semibold">
              <td className="p-5 text-gray-300">Overall ESIE Proficiency</td>
              {candidates.map((cand) => (
                <td key={cand.id} className="p-5">
                  <span className="text-lg font-bold text-cyan-400">{cand.overallScore}%</span>
                  <span className="text-gray-400 block text-[11px]">
                    Confidence: {cand.confidence * 100}%
                  </span>
                </td>
              ))}
            </tr>

            {/* Individual Skills */}
            {skillKeys.map((skillName) => (
              <tr key={skillName} className="hover:bg-navy-800/40 transition-colors">
                <td className="p-5 font-medium text-gray-300">{skillName}</td>
                {candidates.map((cand) => {
                  const s = cand.skills[skillName as keyof typeof cand.skills];
                  return (
                    <td key={cand.id} className="p-5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{s.score}%</span>
                        <span className="text-gray-400">Conf: {s.conf * 100}%</span>
                      </div>
                      <div className="w-full bg-navy-950 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-1.5 rounded-full"
                          style={{ width: `${s.score}%` }}
                        />
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Viva Quality Row */}
            <tr className="hover:bg-navy-800/40 transition-colors">
              <td className="p-5 font-medium text-gray-300">Technical Viva Assessment</td>
              {candidates.map((cand) => (
                <td key={cand.id} className="p-5 text-emerald-400 font-medium">
                  {cand.vivaGrade}
                </td>
              ))}
            </tr>

            {/* Project Coverage Row */}
            <tr className="hover:bg-navy-800/40 transition-colors">
              <td className="p-5 font-medium text-gray-300">AST Repository Test Coverage</td>
              {candidates.map((cand) => (
                <td key={cand.id} className="p-5 text-gray-300">
                  {cand.repoCoverage}
                </td>
              ))}
            </tr>

            {/* Credentials Row */}
            <tr className="hover:bg-navy-800/40 transition-colors">
              <td className="p-5 font-medium text-gray-300">Ed25519 Signed Credentials</td>
              {candidates.map((cand) => (
                <td key={cand.id} className="p-5 text-white font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{cand.credentials} Issued & Verified</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
