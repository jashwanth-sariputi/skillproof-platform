"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState } from "react";
import { 
  Building2, 
  Users, 
  Briefcase, 
  Award, 
  Plus, 
  Search, 
  Sparkles, 
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Filter
} from "lucide-react";

export default function RecruiterDashboardPage() {
  const { user } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("San Francisco, CA / Remote");
  const [jobDesc, setJobDesc] = useState("");
  const [requiredSkill, setRequiredSkill] = useState("Distributed Systems");
  const [minScore, setMinScore] = useState(75);

  const [jobs, setJobs] = useState([
    {
      id: "job-1",
      title: "Senior Distributed Systems Engineer",
      company: "Vanguard Tech Labs",
      location: "San Francisco, CA / Remote",
      skills: ["Distributed Systems (min. 75%)", "Python (min. 70%)"],
      candidateMatches: 3,
      topCandidateMatchScore: 92.4,
    },
    {
      id: "job-2",
      title: "Algorithms & Performance Architect",
      company: "Vanguard Tech Labs",
      location: "Remote",
      skills: ["Algorithms & Data Structures (min. 85%)"],
      candidateMatches: 5,
      topCandidateMatchScore: 88.5,
    },
  ]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobTitle.trim()) {
      const newJob = {
        id: `job-${Date.now()}`,
        title: jobTitle,
        company: "Vanguard Tech Labs",
        location: jobLocation,
        skills: [`${requiredSkill} (min. ${minScore}%)`],
        candidateMatches: 1,
        topCandidateMatchScore: 85.0,
      };
      setJobs([newJob, ...jobs]);
      setShowCreateModal(false);
      setJobTitle("");
      setJobDesc("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-navy-700/80 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
            <Building2 className="w-3.5 h-3.5" />
            <span>Vanguard Tech Labs &middot; Recruiter Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Talent Intelligence Hub
          </h1>
          <p className="text-sm text-gray-300">
            Discover and inspect candidates based on verified competencies and multi-source evidence.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/recruiter/candidates"
            className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold border border-navy-700 flex items-center gap-1.5 transition-colors"
          >
            <Users className="w-4 h-4 text-cyan-400" />
            Discover Talent
          </Link>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 text-xs font-bold shadow-md hover:brightness-110 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            Post New Role
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Active Job Openings</span>
          <p className="text-2xl font-bold text-white">{jobs.length}</p>
          <span className="text-[11px] text-cyan-400">Skill-weighted criteria</span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Verified Candidates</span>
          <p className="text-2xl font-bold text-emerald-400">128 Engineers</p>
          <span className="text-[11px] text-gray-400">Confidence &gt; 80%</span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Assessment Invitations</span>
          <p className="text-2xl font-bold text-purple-400">14 Issued</p>
          <span className="text-[11px] text-gray-400">8 Completed</span>
        </div>

        <div className="p-5 rounded-2xl bg-navy-900/80 border border-navy-800 space-y-1">
          <span className="text-xs text-gray-400">Credentials Inspected</span>
          <p className="text-2xl font-bold text-white">42 Validated</p>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Zero fraud detected
          </span>
        </div>
      </div>

      {/* Active Roles & Candidates Pipeline */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            Active Job Roles & Evidence Match Rankings
          </h2>
          <span className="text-xs text-gray-400">Evaluated against ESIE profiles</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="p-6 rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">{job.title}</h3>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-navy-950 text-gray-300 border border-navy-800">
                    {job.location}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-navy-950 text-cyan-300 border border-cyan-500/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="text-xs text-gray-400 block">Top Candidate Match</span>
                  <span className="text-base font-extrabold text-emerald-400">
                    {job.topCandidateMatchScore}% Fit
                  </span>
                </div>
                <Link
                  href="/recruiter/candidates"
                  className="px-4 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold border border-navy-700 flex items-center gap-1.5 transition-colors"
                >
                  View Matches <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Job Role Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-navy-900 border border-navy-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy-800 pb-3">
              <h3 className="text-lg font-bold text-white">Create Skill-Weighted Job Role</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Distributed Systems Engineer"
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Location</label>
                <input
                  type="text"
                  value={jobLocation}
                  onChange={(e) => setJobLocation(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Required Core Skill</label>
                  <select
                    value={requiredSkill}
                    onChange={(e) => setRequiredSkill(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Distributed Systems">Distributed Systems</option>
                    <option value="Algorithms & Data Structures">Algorithms & Data Structures</option>
                    <option value="Python Core & Concurrency">Python Core & Concurrency</option>
                    <option value="TypeScript & Type-Level Design">TypeScript</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Min. ESIE Score (%)</label>
                  <input
                    type="number"
                    min={40}
                    max={100}
                    value={minScore}
                    onChange={(e) => setMinScore(Number(e.target.value))}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Role Description</label>
                <textarea
                  rows={3}
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  placeholder="Key responsibilities and engineering expectations..."
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl bg-navy-800 text-gray-300 hover:text-white text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-navy-950 font-bold text-xs shadow-md hover:brightness-110"
                >
                  Publish Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
