import Link from "next/link";
import { ShieldCheck, Github, Cpu, FileCheck2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-navy-800/80 bg-navy-950 text-gray-400 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <span className="text-lg font-bold text-white tracking-tight">
              SKILL<span className="text-cyan-400">PROOF</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            The Evidence-Based Skill Intelligence Ecosystem. Verifying what engineers can actually build, not just what their resume claims.
          </p>
          <p className="text-[11px] text-gray-500">
            Advanced Final-Year Research Project &middot; 2026
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
            Core Modules
          </h4>
          <ul className="space-y-2 text-xs">
            <li><span className="text-gray-300">Evidence-Based ESIE Engine</span></li>
            <li><span className="text-gray-300">Isolated Code Execution</span></li>
            <li><span className="text-gray-300">Adaptive AI Technical Viva</span></li>
            <li><span className="text-gray-300">Dynamic Skill Graph</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
            Trust & Integrity
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/verify" className="hover:text-cyan-400 transition-colors">Ed25519 Credential Verification</Link></li>
            <li><span className="text-gray-400">Anti-Cheating & AST Similarity</span></li>
            <li><span className="text-gray-400">Explainable AI Scoring Models</span></li>
            <li><span className="text-gray-400">Candidate Privacy Rights</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
            Research Architecture
          </h4>
          <p className="text-xs text-gray-400 mb-3">
            Investigating multi-source evidence synthesis vs. single-examination test scores.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-700 text-xs text-cyan-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>ESIE Model v1.0 Ready</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-navy-900 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} SkillProof Platform. Designed for verifiable talent intelligence.
      </div>
    </footer>
  );
}
