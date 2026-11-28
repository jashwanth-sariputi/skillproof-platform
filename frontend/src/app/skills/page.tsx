"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Search, 
  Code2, 
  Cpu, 
  Layers, 
  GitFork, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  CheckCircle2,
  BookOpen
} from "lucide-react";

interface SkillItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  prerequisites: string[];
  challengeCount: number;
  level: "Foundational" | "Intermediate" | "Advanced";
}

const SKILL_CATALOGUE: SkillItem[] = [
  {
    id: "1",
    name: "Python Core & Concurrency",
    slug: "python",
    category: "Programming Languages",
    description: "Deep Python mechanics: generators, GIL, async/await, memory management, and metaprogramming.",
    prerequisites: ["Computer Science Fundamentals"],
    challengeCount: 8,
    level: "Intermediate",
  },
  {
    id: "2",
    name: "TypeScript & Type-Level Design",
    slug: "typescript",
    category: "Programming Languages",
    description: "Generics, conditional types, template literals, type narrowing, and compiler AST transformations.",
    prerequisites: ["JavaScript Fundamentals"],
    challengeCount: 6,
    level: "Intermediate",
  },
  {
    id: "3",
    name: "Algorithms & Data Structures",
    slug: "algorithms-data-structures",
    category: "Computer Science",
    description: "Asymptotic analysis, dynamic programming, balanced search trees, graph flow, and amortized complexity.",
    prerequisites: ["Discrete Mathematics"],
    challengeCount: 14,
    level: "Advanced",
  },
  {
    id: "4",
    name: "Distributed Systems & Consensus",
    slug: "distributed-systems",
    category: "System Architecture",
    description: "CAP theorem, Paxos & Raft consensus, vector clocks, linearizability, and fault-tolerant partitions.",
    prerequisites: ["Algorithms & Data Structures", "Operating Systems"],
    challengeCount: 5,
    level: "Advanced",
  },
  {
    id: "5",
    name: "API Design & Microservices Resiliency",
    slug: "api-design-microservices",
    category: "System Architecture",
    description: "Circuit breakers, idempotent consumers, rate limiters, gRPC, and saga transaction patterns.",
    prerequisites: ["Distributed Systems & Consensus"],
    challengeCount: 7,
    level: "Advanced",
  },
  {
    id: "6",
    name: "Web Security & Cryptography",
    slug: "web-security-cryptography",
    category: "Cybersecurity",
    description: "Ed25519 digital signatures, JWT threat models, CSRF/XSS sanitization, and timing attack mitigation.",
    prerequisites: ["Computer Science"],
    challengeCount: 4,
    level: "Advanced",
  },
];

const CATEGORIES = ["All Categories", "Programming Languages", "Computer Science", "System Architecture", "Cybersecurity"];

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSkills = SKILL_CATALOGUE.filter((skill) => {
    const matchesCategory = selectedCategory === "All Categories" || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Ontology & Competency Taxonomy</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Verified Skills Catalogue
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-xl">
            Explore industry-standard competencies. Every skill is evaluated through multi-source evidence: practical challenges, GitHub inspection, and adaptive viva.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills (e.g. Distributed)..."
            className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold"
                : "bg-navy-900 text-gray-400 border border-navy-800 hover:border-navy-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-200 group shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-cyan-400 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  {skill.category}
                </span>
                <span className="text-[11px] text-gray-400 font-medium">
                  {skill.level}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Prerequisites */}
              {skill.prerequisites.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">
                    Prerequisites:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.prerequisites.map((prereq) => (
                      <span
                        key={prereq}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-navy-950 text-gray-300 border border-navy-800"
                      >
                        {prereq}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-navy-800 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {skill.challengeCount} Verified Challenges
              </span>
              <Link
                href={`/skills/${skill.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-0.5 transition-transform"
              >
                Explore Syllabus <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
