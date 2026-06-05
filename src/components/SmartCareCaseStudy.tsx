"use client";

import React, { useEffect } from "react";
import { X, Bot, Shield, Cpu, RefreshCw, Layers, ArrowUpRight, Check } from "lucide-react";

interface SmartCareCaseStudyProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SmartCareCaseStudy({ isOpen, onClose }: SmartCareCaseStudyProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const metrics = [
    { label: "Token Rendering Speed", value: "Real-Time (gRPC)", detail: "Zero-lag symptom triage" },
    { label: "Battery Conservation", value: "22% Saved", detail: "Smart hardware routing" },
    { label: "Offline Sync Resilience", value: "100% Secure", detail: "Conflict-free database CRDT" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      {/* Scrollable Container Box */}
      <div className="relative max-w-4xl w-full max-h-[90vh] bg-[#0b0f19] border border-gray-800 rounded-2xl shadow-2xl overflow-y-auto p-6 md:p-10 font-sans text-gray-300">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all cursor-pointer"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-8 border-b border-gray-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-semibold mb-4">
            <Bot className="w-3.5 h-3.5" />
            <span>Featured Case Study (Final Year Project)</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-2">
            SmartCare AI Health Assistant
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            A high-performance Flutter mobile client integrated with on-device TFLite models and secure APIs for real-time, privacy-focused symptom triaging.
          </p>
        </div>

        {/* Storytelling Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Problem Statement */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-indigo-400 font-bold">
              <Shield className="w-5 h-5" />
              <span>The Problem Space</span>
            </div>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Standard digital triage tools require constant cloud network availability and expose sensitive patient health logs to security breaches. Additionally, continuous on-device inference runs drain mobile battery quickly, limiting accessibility on low-end hardware.
            </p>
          </div>

          {/* Core Solution */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Cpu className="w-5 h-5" />
              <span>The Engineered Solution</span>
            </div>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              A hybrid mobile client that switches between localized inference (TensorFlow Lite) and remote gRPC streaming endpoints depending on connection and battery status. Uses Hive/Isar for encrypted offline-first persistence, synchronized with CRDT protocols.
            </p>
          </div>
        </div>

        {/* Dynamic System flow diagram representation */}
        <div className="mb-8">
          <h3 className="font-bold text-white mb-4 text-sm font-mono uppercase tracking-wider">System Flow Diagram</h3>
          <div className="bg-[#030712] p-5 rounded-xl border border-gray-800 font-mono text-[10px] md:text-xs text-cyan-400 overflow-x-auto flex flex-col gap-2 leading-relaxed">
            <p className="text-indigo-400">// Unified Data Architecture</p>
            <p>[User Symptom Input] → (BLoC State Machine)</p>
            <p className="pl-4">│</p>
            <p className="pl-4">├── [Offline Mode] → Run TensorFlow Lite (Local Core)</p>
            <p className="pl-4">│</p>
            <p className="pl-4">└── [Online Mode]  → Stream symptoms via gRPC (Remote API)</p>
            <p className="pl-8">└── [Response Stream] → Yield token chunks → Render client UI</p>
            <p className="pl-4">│</p>
            <p className="pl-4">└── [Cache Update]  → Save encrypted query to local Isar DB</p>
          </div>
        </div>

        {/* Detailed Challenges Table */}
        <div className="mb-8">
          <h3 className="font-bold text-white mb-4 text-sm font-mono uppercase tracking-wider">Engineering Bottlenecks & Metrics</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 font-mono uppercase text-[10px]">
                  <th className="py-3 px-2">Identified Challenge</th>
                  <th className="py-3 px-2">Architectural Fix</th>
                  <th className="py-3 px-2 text-right">Resulting Metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                <tr>
                  <td className="py-4 px-2 font-semibold text-gray-200">API Response Lag</td>
                  <td className="py-4 px-2 text-gray-400">Implemented chunk-based decoding of raw network streams.</td>
                  <td className="py-4 px-2 text-right text-green-400 font-semibold">-40% UI Lag</td>
                </tr>
                <tr>
                  <td className="py-4 px-2 font-semibold text-gray-200">Local Battery Drain</td>
                  <td className="py-4 px-2 text-gray-400">Created a power-state sensor routing system checking battery levels.</td>
                  <td className="py-4 px-2 text-right text-green-400 font-semibold">+22% Efficiency</td>
                </tr>
                <tr>
                  <td className="py-4 px-2 font-semibold text-gray-200">Offline Desync</td>
                  <td className="py-4 px-2 text-gray-400">Implemented conflict-free vector clocks in Hive DB synchronization.</td>
                  <td className="py-4 px-2 text-right text-green-400 font-semibold">0% Data Loss</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Metrics Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {metrics.map((m, idx) => (
            <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
              <span className="text-[9px] font-mono text-gray-500 uppercase block mb-1">{m.label}</span>
              <span className="text-lg font-extrabold text-white block mb-1">{m.value}</span>
              <span className="text-[10px] text-gray-400">{m.detail}</span>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-4 border-t border-gray-800 pt-6">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold rounded-full transition-all cursor-pointer"
          >
            Close Blueprint
          </button>
        </div>
      </div>
    </div>
  );
}
