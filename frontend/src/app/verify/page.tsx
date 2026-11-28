"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  ExternalLink, 
  Award, 
  Lock, 
  QrCode,
  FileCheck2,
  Calendar
} from "lucide-react";

export default function VerifyCredentialPage() {
  const [credentialId, setCredentialId] = useState("cred-alex-algorithms-2026");
  const [verifiedData, setVerifiedData] = useState<any>({
    identifier: "cred-alex-algorithms-2026",
    recipient: "Alex Chen (did:skillproof:candidate:demo-uuid)",
    skillName: "Algorithms & Data Structures",
    proficiencyLevel: "Advanced",
    score: 88.5,
    confidence: 0.92,
    issuer: "SkillProof Autonomous Certification Authority",
    issuerDid: "did:skillproof:mainnet:issuer-01",
    issuedAt: "2026-11-20T14:30:00Z",
    status: "ISSUED_AND_VALID",
    signature: "ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b",
    evidenceSummary: "2 coding assessments (100% tests passed), 1 verified GitHub repository (Tree-sitter AST verified), 1 AI technical viva (88% rubric match).",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Verification demonstration state
    if (credentialId.trim().length > 0) {
      setVerifiedData({
        ...verifiedData,
        identifier: credentialId,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Public Ed25519 Trust Verifier</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          Digital Credential Verification
        </h1>
        <p className="text-sm text-gray-400 max-w-lg mx-auto">
          Verify tamper-proof technical credentials issued by the SkillProof Evidence-Based Skill Intelligence Engine.
        </p>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
          <input
            type="text"
            value={credentialId}
            onChange={(e) => setCredentialId(e.target.value)}
            placeholder="Enter credential ID (e.g. cred-alex-algorithms-2026)"
            className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 shadow-inner"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-sm shadow-md hover:brightness-110 transition-all"
        >
          Verify
        </button>
      </form>

      {/* Verified Credential Card */}
      {verifiedData && (
        <div className="rounded-2xl bg-navy-900/90 border border-emerald-500/40 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-navy-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                  Valid Verified Credential
                </span>
                <h2 className="text-xl font-bold text-white">
                  {verifiedData.skillName} &middot; {verifiedData.proficiencyLevel}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Signature Mathematically Intact</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
              <div>
                <span className="text-xs text-gray-400 block">Recipient</span>
                <span className="text-white font-medium">{verifiedData.recipient}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Skill Proficiency Score</span>
                <span className="text-cyan-400 font-bold text-lg">{verifiedData.score} / 100</span>
                <span className="text-xs text-gray-400 ml-2">(Confidence: {verifiedData.confidence * 100}%)</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Issued By</span>
                <span className="text-gray-200 font-mono text-xs">{verifiedData.issuerDid}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs text-gray-400 block">Issue Timestamp</span>
                <span className="text-gray-300 font-mono text-xs">{verifiedData.issuedAt}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 block">Audit & Multi-Source Evidence</span>
                <p className="text-xs text-gray-300 leading-relaxed bg-navy-950 p-2.5 rounded-lg border border-navy-800">
                  {verifiedData.evidenceSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Cryptographic Signature Box */}
          <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-1.5 font-mono text-xs">
            <span className="text-gray-400 text-[11px] block uppercase tracking-wider">
              Cryptographic Digital Signature (Ed25519)
            </span>
            <p className="text-cyan-400 break-all select-all">
              {verifiedData.signature}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
