"use client";

import React from "react";
import { Award, Code, BookOpen, Heart } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

export default function About() {
  const stats = [
    { label: "App Development", value: "2+ Years", icon: Code, color: "text-cyan-400" },
    { label: "Core Projects Built", value: "8+ Done", icon: Award, color: "text-indigo-400" },
    { label: "Education Focus", value: "BS SE", icon: BookOpen, color: "text-purple-400" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0b0f19]/30">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(99,102,241,0.02),transparent)]" />
      
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Geometric AI Wireframe Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <GlowEffect className="w-full max-w-sm aspect-square rounded-2xl p-[1px] glass-panel bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
              <div className="w-full h-full bg-[#030712]/90 rounded-2xl flex items-center justify-center p-8 relative overflow-hidden">
                {/* Background grid representation */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
                
                {/* Custom Vector Wireframe representation */}
                <svg
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4/5 h-4/5 text-indigo-500/80 filter drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]"
                >
                  <circle cx="100" cy="50" r="8" fill="var(--accent-cyan)" />
                  <circle cx="50" cy="110" r="6" fill="var(--accent-indigo)" />
                  <circle cx="150" cy="110" r="6" fill="var(--accent-indigo)" />
                  <circle cx="100" cy="160" r="8" fill="var(--accent-purple)" />
                  
                  {/* Outer mesh connections */}
                  <line x1="100" y1="50" x2="50" y2="110" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="100" y1="50" x2="150" y2="110" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="50" y1="110" x2="100" y2="160" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="150" y1="110" x2="100" y2="160" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="50" y1="110" x2="150" y2="110" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
                  
                  {/* Central Node */}
                  <circle cx="100" cy="105" r="16" className="stroke-cyan-400 fill-indigo-950/80" strokeWidth="2" />
                  <path d="M96 100L105 105L96 110" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                {/* Cyber coordinates text tag */}
                <div className="absolute bottom-4 left-4 font-mono text-[9px] text-gray-500">
                  LOC: [33.6844° N, 73.0479° E]
                </div>
              </div>
            </GlowEffect>
          </div>

          {/* Right Column: Narrative Biography */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-gray-300">
            <h3 className="text-xl md:text-2xl font-bold text-white font-sans">
              Bridging Cross-Platform Logic with Machine Intelligence
            </h3>
            
            <p className="text-sm md:text-base leading-relaxed text-gray-400">
              I am a Software Engineering candidate with a deep focus on **Flutter application architecture** and **AI integrations**. Over the past two years, I have committed myself to understanding how high-performance compilation works, writing clean modular patterns (Bloc, clean architectures), and integrating localized artificial intelligence modules into client-facing systems.
            </p>

            <p className="text-sm md:text-base leading-relaxed text-gray-400">
              Whether optimizing render pipelines to hit a locked 60fps on mobile devices, or designing system architectures for projects like **SmartCare AI Health Assistant**, I prioritize developer velocity, code modularity, and smooth user interfaces.
            </p>

            {/* Metrics block */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="flex flex-col gap-2 p-4 bg-white/5 border border-white/5 rounded-xl">
                    <div className="flex items-center gap-2">
                      <IconComponent className={`w-4 h-4 ${stat.color}`} />
                      <span className="text-gray-500 font-mono text-[10px] uppercase">{stat.label}</span>
                    </div>
                    <span className="text-xl md:text-2xl font-bold text-white tracking-tight">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
