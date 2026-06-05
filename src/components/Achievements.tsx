"use client";

import React from "react";
import { Trophy, Star, GraduationCap, ArrowUpRight } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

interface AchievementItem {
  title: string;
  category: string;
  detail: string;
  metric?: string;
  icon: React.ComponentType<any>;
  color: string;
}

export default function Achievements() {
  const items: AchievementItem[] = [
    {
      title: "University CodeFest Hackathon",
      category: "Runner Up",
      detail: "Led a 3-member team to build a responsive Flutter medical reporting utility within a 24-hour sprint. Evaluated on system performance and layout scalability.",
      metric: "Hackathon 2nd Place",
      icon: Trophy,
      color: "text-yellow-400"
    },
    {
      title: "LeetCode Algorithms Platform",
      category: "Top 5% Rank",
      detail: "Solved 200+ structural programming challenges covering arrays, search loops, graphs, and dynamic recursion algorithms. Actively maintaining solving consistency.",
      metric: "Rating: 1720+",
      icon: Star,
      color: "text-orange-400"
    },
    {
      title: "Dean's Honor Roll Candidate",
      category: "Academic Excellence",
      detail: "Enrolled in BS Software Engineering; placed on the honor roll for consecutive semesters for keeping academic marks within the top 5% threshold.",
      metric: "GPA: 3.82",
      icon: GraduationCap,
      color: "text-cyan-400"
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#0b0f19]/30">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <GlowEffect key={idx} glowColor="var(--accent-indigo)" className="rounded-2xl p-[1px] glass-panel shadow-md h-full">
                <div className="bg-[#0b0f19]/90 rounded-2xl p-6 flex flex-col justify-between h-full">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{item.category}</span>
                      <IconComponent className={`w-5 h-5 ${item.color}`} />
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-200 mb-2">{item.title}</h3>
                    <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-6">
                      {item.detail}
                    </p>
                  </div>

                  {/* Highlight Metric */}
                  {item.metric && (
                    <div className="bg-[#030712] py-2 px-3 rounded-lg border border-gray-800/80 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">Verification Metric</span>
                      <span className="text-xs font-mono font-bold text-white flex items-center gap-0.5">
                        <span>{item.metric}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
                      </span>
                    </div>
                  )}
                </div>
              </GlowEffect>
            );
          })}
        </div>
      </div>
    </section>
  );
}
