"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, FileText, Bot, Activity, Cpu, Sparkles } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

export default function Hero() {
  const [nameText, setNameText] = useState("Talha Waheed");
  const [isScrambling, setIsScrambling] = useState(false);

  // Text scramble effect for premium loading
  const scrambleName = () => {
    if (isScrambling) return;
    setIsScrambling(true);
    const targetName = "Talha Waheed";
    const letters = "ABCDEFGHIKLMNOPQRSTUVWXYYZ$%#@*&";
    let iterations = 0;

    const interval = setInterval(() => {
      setNameText((prev) =>
        targetName
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations) return targetName[index];
            return letters[Math.floor(Math.random() * letters.length)];
          })
          .join("")
      );

      if (iterations >= targetName.length) {
        clearInterval(interval);
        setNameText(targetName);
        setIsScrambling(false);
      }
      iterations += 1/3;
    }, 30);
  };

  useEffect(() => {
    scrambleName();
  }, []);

  const handleExploreClick = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Headline Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Flutter Architect & Creative Engineer</span>
          </div>

          {/* Name with scramble hover */}
          <h1 
            onMouseEnter={scrambleName}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 cursor-default select-none text-white"
          >
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500">{nameText}</span>
          </h1>

          {/* Subheadline Tagline */}
          <h2 className="text-lg sm:text-xl font-medium text-gray-300 mb-6 max-w-xl leading-relaxed">
            Engineering Intelligent Interfaces. Architecture for Cross-Platform Scale.
          </h2>

          {/* Bullet Pitch */}
          <p className="text-sm sm:text-base text-gray-400 mb-8 max-w-lg leading-relaxed">
            I craft responsive, premium user interfaces powered by structured Dart engines and robust AI pipelines. Specializing in highly performant Flutter apps, Next.js setups, and embedded model orchestrations.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={handleExploreClick}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-full shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-950/20 text-gray-300 hover:text-cyan-400 font-semibold text-sm rounded-full transition-all duration-300"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right Dashboard Mockup Column */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <GlowEffect className="w-full max-w-md rounded-2xl p-[1px] glass-panel shadow-2xl">
            <div className="bg-[#0b0f19]/90 rounded-2xl p-6 flex flex-col gap-6 text-xs text-gray-400 font-mono">
              {/* Header bar */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span className="font-bold text-gray-200">Flutter Canvas: Engine Active</span>
                </div>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                </div>
              </div>

              {/* Status Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-gray-500 block mb-1">FPS Telemetry</span>
                  <span className="text-sm font-bold text-green-400 font-sans">60.0 fps (Stable)</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-gray-500 block mb-1">Memory Footprint</span>
                  <span className="text-sm font-bold text-cyan-400 font-sans">4.8 MB</span>
                </div>
              </div>

              {/* Console log simulation */}
              <div className="flex flex-col gap-1.5 bg-[#030712] p-4 rounded-lg border border-gray-800/80 font-mono text-[10px] text-gray-500 max-h-[140px] overflow-y-auto">
                <p className="text-indigo-400">⚡ [SysCheck] Flutter VM initialized.</p>
                <p>⚡ [SysCheck] Platform channels wired.</p>
                <p className="text-cyan-400">📡 [API] Connecting to local LLM core...</p>
                <p className="text-green-400">✔ [API] LLM connection success (12ms latency)</p>
                <p>🤖 [Model] Local weight parameters verified.</p>
                <p className="text-yellow-400">✨ [Status] SmartCare agent standing by.</p>
              </div>

              {/* Core capabilities list */}
              <div className="flex flex-col gap-2.5">
                <span className="text-gray-400 font-bold block">Engine Specifications:</span>
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>BLoC State Machine + Clean Architecture</span>
                </div>
                <div className="flex items-center gap-3">
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <span>On-Device Symptoms Classifier (MLKit/Lite)</span>
                </div>
              </div>
            </div>
          </GlowEffect>
        </div>
      </div>
    </section>
  );
}
