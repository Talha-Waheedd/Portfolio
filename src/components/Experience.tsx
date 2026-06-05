"use client";

import React from "react";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  bullets: string[];
  tags: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: "Flutter Developer",
      company: "Contract & Freelance",
      duration: "Oct 2024 - Present",
      bullets: [
        "Architected cross-platform mobile engines using the Flutter framework, achieving a locked 60fps across iOS and Android.",
        "Managed enterprise-scale state logic using BLoC/Repository patterns, enforcing clean separation of UI and business rules.",
        "Integrated custom platform channels for native OS hardware interactions and synchronized caching mechanisms using Hive/Isar DB.",
        "Hooked intelligent classification layers directly to on-device symptoms detectors via TensorFlow Lite and custom REST layers."
      ],
      tags: ["Flutter", "Dart", "BLoC", "Hive DB", "TensorFlow Lite", "REST APIs"]
    },
    {
      role: "Software Engineering Intern",
      company: "Tech Solutions Corp",
      duration: "May 2024 - Aug 2024",
      bullets: [
        "Supported cross-team native system compilation and version alignment, ensuring Gradle and CocoaPods dependencies matched specifications.",
        "Profiled memory leaks in the UI thread using DevTools, reducing launch latencies by 15% through lazy list loading.",
        "Collaborated closely with visual designers to implement pixel-perfect layouts, responsive typography, and theme-switching systems."
      ],
      tags: ["Git", "Android SDK", "Dart DevTools", "CocoaPods", "Gradle", "Responsive UI"]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#0b0f19]/20">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-gray-800 ml-4 md:ml-8 flex flex-col gap-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              {/* Pulsing indicator node */}
              <span className="absolute -left-[13px] top-1.5 flex h-6 h-6 items-center justify-center rounded-full bg-[#030712] border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                <Briefcase className="w-3 h-3 text-indigo-400" />
              </span>

              {/* Card Container */}
              <div className="p-6 bg-white/5 border border-white/5 hover:border-indigo-500/30 rounded-2xl transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-cyan-400 font-semibold">{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="flex flex-col gap-3 mb-6">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5 items-start text-xs md:text-sm text-gray-400 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-indigo-500/80 mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2.5 py-1 bg-[#030712] border border-gray-800 rounded-md text-[10px] font-mono text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
