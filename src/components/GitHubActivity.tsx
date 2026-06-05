"use client";

import React from "react";
import { GitBranch, Star, Code, Eye, RefreshCw } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

export default function GitHubActivity() {
  // Mock contribution grid matrix (53 weeks * 7 days represented as 24 cols)
  const columns = 28;
  const rows = 7;
  const contributionGrid: number[][] = Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => {
      const rand = Math.random();
      if (rand < 0.3) return 0; // No commits
      if (rand < 0.6) return 1; // Light contribution
      if (rand < 0.85) return 2; // Medium contribution
      return 3; // Heavy contribution
    })
  );

  const stats = [
    { label: "Repositories", value: "12+", icon: Code },
    { label: "Stars Earned", value: "8", icon: Star },
    { label: "Active Branch", value: "main", icon: GitBranch }
  ];

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-[#0b0f19]/30">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Code <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Activity</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Contribution Grid Grid representation */}
          <div className="lg:col-span-8">
            <GlowEffect glowColor="var(--accent-indigo)" className="rounded-2xl p-[1px] glass-panel shadow-lg">
              <div className="bg-[#0b0f19]/90 rounded-2xl p-6 flex flex-col gap-6">
                
                {/* Header info */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-gray-200">GitHub contributions: Talha-Waheedd</span>
                  </div>
                  <a
                    href="https://github.com/Talha-Waheedd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] font-semibold text-cyan-400 hover:underline"
                  >
                    <span>View Profile</span>
                    <Eye className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Grid */}
                <div className="flex flex-col gap-1.5 overflow-x-auto pb-2">
                  {contributionGrid.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex gap-1.5 min-w-[380px]">
                      {row.map((val, colIdx) => {
                        let bgClass = "bg-gray-900 border-gray-900";
                        if (val === 1) bgClass = "bg-indigo-900/40 border-indigo-900/50";
                        if (val === 2) bgClass = "bg-indigo-600/70 border-indigo-600/80";
                        if (val === 3) bgClass = "bg-cyan-400 border-cyan-400";
                        
                        return (
                          <div
                            key={colIdx}
                            className={`w-3.5 h-3.5 rounded-[2px] border ${bgClass} transition-colors duration-300 hover:scale-110 cursor-pointer`}
                            title={`${val === 0 ? "No" : val === 1 ? "1-2" : val === 2 ? "3-4" : "5+"} contributions`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-end gap-1.5 font-mono text-[9px] text-gray-500">
                  <span>Less</span>
                  <div className="w-3 h-3 bg-gray-900 border border-gray-800 rounded-[2px]" />
                  <div className="w-3 h-3 bg-indigo-900/40 border border-indigo-900/50 rounded-[2px]" />
                  <div className="w-3 h-3 bg-indigo-600/70 border border-indigo-600/80 rounded-[2px]" />
                  <div className="w-3 h-3 bg-cyan-400 border border-cyan-400 rounded-[2px]" />
                  <span>More</span>
                </div>

              </div>
            </GlowEffect>
          </div>

          {/* Right Column: Statistics Grid */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div key={idx} className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#030712] border border-gray-800 text-indigo-400">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono text-gray-400 font-semibold">{stat.label}</span>
                  </div>
                  <span className="text-base font-extrabold text-white font-mono">{stat.value}</span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
