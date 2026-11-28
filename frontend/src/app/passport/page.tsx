"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Copy, 
  Share2, 
  Github, 
  Terminal, 
  Cpu, 
  Lock, 
  Calendar,
  Sparkles,
  QrCode,
  ArrowUpRight
} from "lucide-react";

export default function SkillPassportPage() {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(true);

  const passport = {
    candidateId: "alex-chen-uuid",
    name: "Alex Chen",
    headline: "Staff Software Engineer & Distributed Systems Architect",
    githubUsername: "alexchen-dev",
    passportDid: "did:skillproof:candidate:alex-chen-uuid",
    issuedCredentialsCount: 2,
    overallVerifiedIndex: 88.5,
    overallConfidence: 0.92,
    verifiedSkills: [
      {
        name: "Algorithms & Data Structures",
        level: "Advanced",
        score: 88.5,
        confidence: 0.92,
        evidence: "10/10 tests passed (O(1) complexity), LRU Cache",
      },
      {
        name: "Distributed Systems & Consensus",
        level: "Advanced",
        score: 84.0,
        confidence: 0.89,
        evidence: "Raft node implementation, 92% viva defense",
      },
      {
        name: "Python Core & Concurrency",
        level: "Expert",
        score: 91.0,
        confidence: 0.95,
        evidence: "AsyncIO, 87.5% repo test coverage",
      },
    ],
    credential: {
      identifier: "cred-alex-algorithms-2026",
      title: "Verified Competency in Algorithms & Data Structures",
      issuerDid: "did:skillproof:mainnet:issuer-01",
      signature: "ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b",
      issuedAt: "November 2026",
    },
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner & Passport Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-cyan-500/30 shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official SkillProof Verified Skill Passport</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {passport.name}
            </h1>
            <p className="text-sm text-gray-300">
              {passport.headline}
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
              <span className="flex items-center gap-1 text-white">
                <Github className="w-3.5 h-3.5" /> @{passport.githubUsername}
              </span>
              <span>&middot;</span>
              <span>{passport.passportDid}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleCopyLink}
              className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold border border-navy-700 flex items-center gap-1.5 transition-colors shadow-md w-full sm:w-auto justify-center"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? "Link Copied!" : "Share Passport"}
            </button>

            <div className="p-4 rounded-2xl bg-navy-950 border border-navy-800 text-center min-w-[120px]">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block">ESIE Verified</span>
              <span className="text-2xl font-extrabold text-cyan-400">{passport.overallVerifiedIndex}%</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">92% Confidence</span>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Competencies */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            Verified Technical Competencies
          </h2>
          <span className="text-xs text-gray-400">Multi-source evidence backed</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {passport.verifiedSkills.map((s) => (
            <div
              key={s.name}
              className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-3 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {s.level}
                  </span>
                  <span className="text-xs font-bold text-emerald-400">
                    {s.score}%
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{s.name}</h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {s.evidence}
                </p>
              </div>

              <div className="pt-2 border-t border-navy-800/80 text-[10px] text-gray-400 flex justify-between">
                <span>Confidence:</span>
                <span className="text-white font-medium">{Math.round(s.confidence * 100)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verifiable Credential Stamp with Ed25519 Signature & QR Code */}
      <div className="p-8 rounded-3xl bg-navy-900/90 border border-emerald-500/40 space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-navy-800 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-md shadow-emerald-500/10">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold">
                Ed25519 Authenticated Digital Credential
              </span>
              <h3 className="text-lg font-bold text-white">
                {passport.credential.title}
              </h3>
            </div>
          </div>

          <Link
            href={`/verify?id=${passport.credential.identifier}`}
            className="px-4 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-cyan-400 hover:text-cyan-300 text-xs font-bold border border-navy-700 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            Public Verification Portal <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <span className="text-gray-400 block">Unique Credential Hash</span>
            <span className="font-mono text-white text-xs">{passport.credential.identifier}</span>
          </div>
          <div className="space-y-2">
            <span className="text-gray-400 block">Autonomous Issuer DID</span>
            <span className="font-mono text-white text-xs">{passport.credential.issuerDid}</span>
          </div>
          <div className="space-y-2">
            <span className="text-gray-400 block">Issue Date</span>
            <span className="text-white font-medium">{passport.credential.issuedAt}</span>
          </div>
        </div>

        {/* Cryptographic Signature Box */}
        <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1.5 font-mono text-xs">
          <span className="text-gray-400 text-[10px] block uppercase tracking-wider">
            Canonical Payload Cryptographic Signature
          </span>
          <p className="text-cyan-400 break-all select-all font-mono">
            {passport.credential.signature}
          </p>
        </div>

        {/* Privacy Setting Toggle */}
        <div className="flex items-center justify-between pt-4 border-t border-navy-800 text-xs">
          <span className="text-gray-400">
            Candidate Privacy Mode: <strong className="text-white">{isPublic ? "Publicly Accessible" : "Private (Invite Only)"}</strong>
          </span>
          <button
            onClick={() => setIsPublic(!isPublic)}
            className="text-cyan-400 hover:underline font-semibold"
          >
            {isPublic ? "Switch to Private Mode" : "Switch to Public Mode"}
          </button>
        </div>
      </div>
    </div>
  );
}
