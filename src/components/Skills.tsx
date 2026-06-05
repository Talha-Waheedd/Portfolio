"use client";

import React, { useState } from "react";
import { Smartphone, Monitor, Brain, Wrench } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

interface SkillItem {
  name: string;
  detail: string;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  color: string;
  skills: SkillItem[];
}

export default function Skills() {
  // Categorized skill matrix
  const categories: SkillCategory[] = [
    {
      title: "Mobile Architecture",
      icon: Smartphone,
      color: "text-cyan-400",
      skills: [
        { name: "Flutter SDK", detail: "Custom native engines, render optimizations, and custom paints." },
        { name: "Dart VM", detail: "Isolates, multi-threading asynchronous streams, and event loops." },
        { name: "BLoC & Riverpod", detail: "Unidirectional architecture flows, state isolation, and dependency injection." },
        { name: "Platform Channels", detail: "Writing native Swift/Kotlin bindings to run device-level APIs." },
        { name: "Android/iOS SDK", detail: "Manifest allocations, Gradle, CocoaPods, and App Store guidelines." }
      ]
    },
    {
      title: "Frontend & Web",
      icon: Monitor,
      color: "text-indigo-400",
      skills: [
        { name: "Next.js (App Router)", detail: "Static site generation, API routing, server components." },
        { name: "React & TypeScript", detail: "Strongly typed component trees, hooks, custom state management." },
        { name: "CSS Modules", detail: "Scoped, performant CSS styling using variables and media bindings." },
        { name: "Responsive Design", detail: "Fluid layouts matching multi-size target resolutions." },
        { name: "ESLint & Build Tools", detail: "Code linting audits, Webpack bundles, Vite compilations." }
      ]
    },
    {
      title: "AI & Data Engineering",
      icon: Brain,
      color: "text-purple-400",
      skills: [
        { name: "Python Core", detail: "Scientific computing, model loading, and training scripts." },
        { name: "TensorFlow Lite", detail: "Quantizing weights to run ML inference locally on Android/iOS." },
        { name: "MLKit Engine", detail: "On-device OCR scanner, barcode tracking, face recognition." },
        { name: "API Layer Integrations", detail: "Secure middleware calls to OpenAI, Hugging Face, or Gemini." },
        { name: "Prompt Engineering", detail: "Optimizing token structure, system instructions, and schemas." }
      ]
    },
    {
      title: "Backend & Systems",
      icon: Wrench,
      color: "text-pink-400",
      skills: [
        { name: "Node.js & Express", detail: "JSON APIs, server routers, and token authentications." },
        { name: "Firebase Suite", detail: "Firestore, Cloud Functions, OAuth logins, and crashlogs." },
        { name: "Git & GitHub Actions", detail: "Branch structures, pull audits, automated build scripts." },
        { name: "SQL & NoSQL Databases", detail: "PostgreSQL structures, SQLite, Isar DB, and MongoDB." },
        { name: "CI/CD Workflows", detail: "Automated compiler releases, Fastlane tracks, Vercel hooks." }
      ]
    }
  ];

  // Track currently active description for each category card
  const [activeDetails, setActiveDetails] = useState<Record<number, string>>({
    0: "Hover over any chip to view diagnostic details.",
    1: "Hover over any chip to view diagnostic details.",
    2: "Hover over any chip to view diagnostic details.",
    3: "Hover over any chip to view diagnostic details."
  });

  const handleHover = (categoryIdx: number, detail: string) => {
    setActiveDetails((prev) => ({
      ...prev,
      [categoryIdx]: detail
    }));
  };

  const handleHoverLeave = (categoryIdx: number) => {
    setActiveDetails((prev) => ({
      ...prev,
      [categoryIdx]: "Hover over any chip to view diagnostic details."
    }));
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030712]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        {/* 4-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, catIdx) => {
            const IconComponent = category.icon;
            return (
              <GlowEffect
                key={catIdx}
                glowColor={
                  catIdx === 0
                    ? "var(--accent-cyan)"
                    : catIdx === 1
                    ? "var(--accent-indigo)"
                    : catIdx === 2
                    ? "var(--accent-purple)"
                    : "var(--accent-purple)"
                }
                className="rounded-2xl p-[1px] glass-panel shadow-lg"
              >
                <div className="bg-[#0b0f19]/80 rounded-2xl p-6 flex flex-col h-full justify-between">
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-2 rounded-lg bg-white/5 border border-white/5 ${category.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-gray-200 text-sm">{category.title}</h3>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {category.skills.map((skill, skillIdx) => (
                        <div
                          key={skillIdx}
                          onMouseEnter={() => handleHover(catIdx, skill.detail)}
                          onMouseLeave={() => handleHoverLeave(catIdx)}
                          className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-lg text-[10px] md:text-xs font-mono text-gray-300 hover:text-white transition-all cursor-default"
                        >
                          {skill.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Telemetry Output box */}
                  <div className="bg-[#030712] p-4 rounded-xl border border-gray-800/80 min-h-[72px] flex flex-col justify-center">
                    <span className="text-[9px] font-mono text-gray-500 uppercase block mb-1">Tele-Telemetry Output:</span>
                    <p className="text-[10px] md:text-xs font-mono text-gray-400 leading-normal">
                      {activeDetails[catIdx]}
                    </p>
                  </div>
                </div>
              </GlowEffect>
            );
          })}
        </div>
      </div>
    </section>
  );
}
