"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  GitFork, 
  Cpu, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  Award,
  Terminal,
  ArrowUpRight,
  Filter
} from "lucide-react";

interface GraphNode {
  id: string;
  name: string;
  slug: string;
  category: string;
  proficiency: number;
  confidence: number;
  status: "VERIFIED" | "IN_PROGRESS" | "UNLOCKED" | "LOCKED";
  x: number;
  y: number;
  prerequisites: string[];
  evidenceCount: number;
}

const GRAPH_NODES: GraphNode[] = [
  {
    id: "cs-fund",
    name: "CS Fundamentals",
    slug: "algorithms-data-structures",
    category: "Computer Science",
    proficiency: 92.0,
    confidence: 0.95,
    status: "VERIFIED",
    x: 10,
    y: 40,
    prerequisites: [],
    evidenceCount: 6,
  },
  {
    id: "algo",
    name: "Algorithms & Data Structures",
    slug: "algorithms-data-structures",
    category: "Computer Science",
    proficiency: 88.5,
    confidence: 0.92,
    status: "VERIFIED",
    x: 35,
    y: 20,
    prerequisites: ["cs-fund"],
    evidenceCount: 4,
  },
  {
    id: "python",
    name: "Python Core & Concurrency",
    slug: "python",
    category: "Programming Languages",
    proficiency: 91.0,
    confidence: 0.95,
    status: "VERIFIED",
    x: 35,
    y: 65,
    prerequisites: ["cs-fund"],
    evidenceCount: 5,
  },
  {
    id: "dist-sys",
    name: "Distributed Systems & Consensus",
    slug: "distributed-systems",
    category: "System Architecture",
    proficiency: 84.0,
    confidence: 0.89,
    status: "VERIFIED",
    x: 65,
    y: 35,
    prerequisites: ["algo", "python"],
    evidenceCount: 3,
  },
  {
    id: "security",
    name: "Web Security & Cryptography",
    slug: "web-security-cryptography",
    category: "Cybersecurity",
    proficiency: 72.0,
    confidence: 0.78,
    status: "IN_PROGRESS",
    x: 88,
    y: 20,
    prerequisites: ["dist-sys"],
    evidenceCount: 1,
  },
  {
    id: "api-micro",
    name: "API Design & Resiliency",
    slug: "api-design-microservices",
    category: "System Architecture",
    proficiency: 65.0,
    confidence: 0.70,
    status: "UNLOCKED",
    x: 88,
    y: 60,
    prerequisites: ["dist-sys"],
    evidenceCount: 0,
  },
];

export default function SkillGraphPage() {
  const [selectedNode, setSelectedNode] = useState<GraphNode>(GRAPH_NODES[3]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <GitFork className="w-3.5 h-3.5" />
            <span>Module J &middot; Dynamic Skill Graph Ontology</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Interactive Competency Graph
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Explore dependency trees, prerequisite progressions, and verified evidence telemetry across connected engineering disciplines.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Verified (&gt;80%)
          </span>
          <span className="flex items-center gap-1 text-cyan-400">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> In Progress
          </span>
          <span className="flex items-center gap-1 text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-500" /> Unlocked
          </span>
        </div>
      </div>

      {/* Main Graph & Node Inspector Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Graph Canvas (8 cols) */}
        <div className="lg:col-span-8 rounded-2xl bg-navy-900/90 border border-navy-800 p-6 min-h-[500px] relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="absolute top-4 left-4 z-10 text-[10px] text-gray-500 font-mono">
            Directed Acyclic Graph (DAG) &middot; Click nodes to inspect evidence
          </div>

          {/* Graph Nodes */}
          <div className="relative w-full h-[440px]">
            {/* SVG Connecting Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-navy-700 stroke-[2] stroke-dasharray-[4,4]">
              {/* Edge cs-fund -> algo */}
              <line x1="20%" y1="45%" x2="40%" y2="25%" className="stroke-cyan-500/40" />
              {/* Edge cs-fund -> python */}
              <line x1="20%" y1="45%" x2="40%" y2="68%" className="stroke-cyan-500/40" />
              {/* Edge algo -> dist-sys */}
              <line x1="45%" y1="28%" x2="68%" y2="40%" className="stroke-emerald-500/40" />
              {/* Edge python -> dist-sys */}
              <line x1="45%" y1="68%" x2="68%" y2="42%" className="stroke-emerald-500/40" />
              {/* Edge dist-sys -> security */}
              <line x1="72%" y1="40%" x2="88%" y2="25%" className="stroke-purple-500/40" />
              {/* Edge dist-sys -> api-micro */}
              <line x1="72%" y1="42%" x2="88%" y2="65%" className="stroke-gray-600/40" />
            </svg>

            {/* Render Nodes */}
            {GRAPH_NODES.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 p-3.5 rounded-2xl border text-center shadow-lg ${
                    isSelected
                      ? "bg-navy-800 border-cyan-400 ring-2 ring-cyan-400/50 scale-105 z-20"
                      : "bg-navy-950/90 border-navy-700/80 hover:border-cyan-500/40 hover:scale-102 z-10"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 font-bold">
                      {node.category.slice(0, 10)}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-white max-w-[120px] truncate">
                    {node.name}
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="text-xs font-extrabold text-emerald-400">
                      {node.proficiency}%
                    </span>
                    <span className="text-[10px] text-gray-400">
                      ({Math.round(node.confidence * 100)}% conf)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-right text-[11px] text-gray-500">
            ESIE Confidence Radial Calibration active
          </div>
        </div>

        {/* Node Detail Inspector (4 cols) */}
        <div className="lg:col-span-4 rounded-2xl bg-navy-900/90 border border-navy-800 p-6 space-y-6 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-navy-800">
              <span className="text-[11px] font-semibold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                {selectedNode.category}
              </span>
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {selectedNode.status}
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">{selectedNode.name}</h2>
              <p className="text-xs text-gray-400 mt-1">
                Prerequisites: {selectedNode.prerequisites.length > 0 ? selectedNode.prerequisites.join(", ") : "Foundational"}
              </p>
            </div>

            {/* Score & Confidence */}
            <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 grid grid-cols-2 gap-3 text-center">
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">ESIE Score</span>
                <span className="text-2xl font-extrabold text-cyan-400">{selectedNode.proficiency}%</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">Confidence</span>
                <span className="text-2xl font-extrabold text-emerald-400">{selectedNode.confidence * 100}%</span>
              </div>
            </div>

            {/* Multi-Source Evidence Channels */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-white block">
                Evidence Portfolio ({selectedNode.evidenceCount} records)
              </span>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 flex justify-between items-center">
                  <span className="text-gray-300">Coding Assessments</span>
                  <span className="text-cyan-400 font-bold">100% Passed</span>
                </div>
                <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 flex justify-between items-center">
                  <span className="text-gray-300">GitHub Repo Analysis</span>
                  <span className="text-purple-400 font-bold">87.5% Coverage</span>
                </div>
                <div className="p-2.5 rounded-lg bg-navy-950 border border-navy-800 flex justify-between items-center">
                  <span className="text-gray-300">Adaptive AI Viva</span>
                  <span className="text-emerald-400 font-bold">92% Grade</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-navy-800">
            <Link
              href={`/skills/${selectedNode.slug}`}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-xs shadow-md hover:brightness-110 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              Explore Skill & Practice Challenges <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
