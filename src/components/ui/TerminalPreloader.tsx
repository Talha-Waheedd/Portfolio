"use client";

import React, { useEffect, useState } from "react";

interface TerminalPreloaderProps {
  onComplete: () => void;
}

export default function TerminalPreloader({ onComplete }: TerminalPreloaderProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const consoleMessages = [
    "talha-waheed@system:~$ init portfolio --mode=creative-architect",
    "⚡ Initializing visual core modules...",
    "✔ Loaded design system: 50% AI / 30% SaaS / 20% Glassmorphism",
    "✔ Core assets cached locally: /public/resume.pdf",
    "📡 Establishing terminal bridge: github.com/Talha-Waheedd",
    "🤖 Booting SmartCare AI Health Assistant case study...",
    "✨ System is now online. Welcome."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < consoleMessages.length) {
        setLines((prev) => [...prev, consoleMessages[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        // Start fade out sequence
        setTimeout(() => {
          setIsFadingOut(true);
          // Trigger complete callback
          setTimeout(() => {
            onComplete();
          }, 600); // matches transition duration
        }, 800);
      }
    }, 180);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#030712] transition-opacity duration-500 ease-in-out ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xl p-6 font-mono text-xs md:text-sm text-gray-400">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-800">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-gray-500">terminal-session.sh</span>
        </div>
        
        {/* Terminal Lines */}
        <div className="flex flex-col gap-2 min-h-[160px]">
          {lines.map((line, idx) => {
            const isCommand = line.startsWith("talha-waheed");
            const isSuccess = line.startsWith("✔") || line.startsWith("✨");
            return (
              <div key={idx} className="flex gap-2">
                {!isCommand && <span className="text-gray-600 select-none">{"  >"}</span>}
                <span
                  className={
                    isCommand
                      ? "text-cyan-400 font-bold"
                      : isSuccess
                      ? "text-indigo-400"
                      : "text-gray-300"
                  }
                >
                  {line}
                </span>
              </div>
            );
          })}
          <div className="flex items-center gap-1">
            <span className="text-gray-600 select-none">{"  >"}</span>
            <span className="w-2 h-4 bg-cyan-400 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
