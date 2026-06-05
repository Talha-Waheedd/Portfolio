"use client";

import React, { useState } from "react";
import { FolderGit, ExternalLink, Bot, Sparkles, BookOpen } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";
import SmartCareCaseStudy from "./SmartCareCaseStudy";

interface ProjectItem {
  title: string;
  tagline: string;
  desc: string;
  tags: string[];
  github?: string;
  demo?: string;
  isFeatured?: boolean;
}

export default function Projects() {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  const projects: ProjectItem[] = [
    {
      title: "SmartCare AI Health Assistant",
      tagline: "Final Year Project | AI Mobile Health System",
      desc: "An intelligent, privacy-first healthcare client that runs on-device neural symptom assessments when offline, and securely streams medical analytics over encrypted gRPC channels when online. Built with Flutter, Dart VM, and TensorFlow Lite.",
      tags: ["Flutter", "Dart", "BLoC", "TensorFlow Lite", "gRPC", "Isar DB"],
      github: "https://github.com/Talha-Waheedd",
      isFeatured: true
    },
    {
      title: "Premium Engineering Portfolio",
      tagline: "Web Architecture & Creative Frontend",
      desc: "A high-performance Next.js portfolio website built with modular CSS modules, customized Google typography, accessibility outlines, and lightweight coordinate-tracking hover effects.",
      tags: ["Next.js", "React", "TypeScript", "CSS Modules", "Vercel"],
      github: "https://github.com/Talha-Waheedd",
      demo: "https://talhawaheed.dev"
    },
    {
      title: "Flutter Task Engine",
      tagline: "Mobile State Machine & Scheduler",
      desc: "A responsive Dart task engine mapping complex async loops. Implements robust dependency injection, decoupled repository blocks, and background thread notification services.",
      tags: ["Flutter SDK", "Dart VM", "Riverpod", "Hive DB", "Notifications"],
      github: "https://github.com/Talha-Waheedd"
    },
    {
      title: "ML Document Classifier",
      tagline: "AI Inference & Python Core Utility",
      desc: "A lightweight invoice classifier that parses raw text documents, converts them to dense vector representations, and runs classification pipelines using mobile-net parameters.",
      tags: ["Python", "SciKit-Learn", "FastAPI", "Docker", "PyTest"],
      github: "https://github.com/Talha-Waheedd"
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#030712]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Projects <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Catalog</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {projects.map((project, idx) => {
            if (project.isFeatured) {
              return (
                /* Full-width Featured SmartCare Card */
                <div key={idx} className="lg:col-span-12">
                  <GlowEffect glowColor="var(--accent-cyan)" className="rounded-2xl p-[1px] glass-panel shadow-2xl">
                    <div className="bg-[#0b0f19]/90 rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      <div className="md:col-span-7 flex flex-col items-start text-left">
                        {/* Featured Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-semibold mb-4">
                          <Bot className="w-3.5 h-3.5" />
                          <span>Flagship Final Year Project</span>
                        </div>
                        
                        <h3 className="text-xl md:text-3xl font-extrabold text-white mb-2">{project.title}</h3>
                        <span className="text-xs font-mono text-gray-500 mb-4 block uppercase tracking-wider">{project.tagline}</span>
                        <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-6">
                          {project.desc}
                        </p>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tags.map((tag, tagIdx) => (
                            <span key={tagIdx} className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-md text-[10px] font-mono text-gray-300">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4">
                          <button
                            onClick={() => setIsCaseStudyOpen(true)}
                            className="flex items-center gap-1.5 px-5 py-2.5 bg-cyan-950/40 border border-cyan-800/40 hover:border-cyan-500 text-cyan-400 text-xs font-semibold rounded-full hover:bg-cyan-900/40 transition-all cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>View Case Study & Architecture</span>
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-gray-500 text-gray-300 text-xs font-semibold rounded-full hover:bg-white/10 transition-all"
                            >
                              <FolderGit className="w-4 h-4" />
                              <span>GitHub Code</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Mock Frame Visual */}
                      <div className="md:col-span-5 flex justify-center">
                        <div className="relative w-full max-w-[240px] aspect-[9/18] rounded-3xl border-4 border-gray-800 bg-[#030712] shadow-2xl p-3 flex flex-col gap-4 text-[9px] text-gray-500 font-mono">
                          {/* Notch */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-800 rounded-b-xl z-20" />
                          
                          {/* Inner Screen Header */}
                          <div className="flex items-center justify-between mt-4 pb-2 border-b border-gray-900">
                            <span className="text-[7px] text-cyan-400">SMARTCARE V1.0</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          </div>

                          {/* Chat bubbles */}
                          <div className="flex flex-col gap-2 flex-grow justify-end pb-8">
                            <div className="p-2 bg-indigo-950/40 border border-indigo-900/50 rounded-lg text-indigo-300 max-w-[80%] self-start">
                              Hi Talha, I am feeling minor head congestion.
                            </div>
                            <div className="p-2 bg-cyan-950/50 border border-cyan-900/50 rounded-lg text-cyan-300 max-w-[85%] self-end text-right">
                              🤖 Local analysis: Potential sinus pressure detected. Offline mode active.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </GlowEffect>
                </div>
              );
            } else {
              return (
                /* Regular Project Card */
                <div key={idx} className="lg:col-span-4">
                  <GlowEffect glowColor="var(--accent-indigo)" className="rounded-2xl p-[1px] glass-panel shadow-lg h-full">
                    <div className="bg-[#0b0f19]/90 rounded-2xl p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <FolderGit className="w-6 h-6 text-indigo-400" />
                          <div className="flex items-center gap-2">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 text-gray-500 hover:text-white rounded-md hover:bg-white/5 transition-all"
                                title="Repository"
                              >
                                <FolderGit className="w-4 h-4" />
                              </a>
                            )}
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 text-gray-500 hover:text-white rounded-md hover:bg-white/5 transition-all"
                                title="Live Link"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-200 mb-1">{project.title}</h3>
                        <span className="text-[10px] font-mono text-gray-500 mb-3 block uppercase tracking-wider">{project.tagline}</span>
                        <p className="text-xs text-gray-400 leading-relaxed mb-6">
                          {project.desc}
                        </p>
                      </div>

                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag, tagIdx) => (
                          <span key={tagIdx} className="px-2 py-0.5 bg-[#030712] border border-gray-800 rounded text-[9px] font-mono text-gray-500">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlowEffect>
                </div>
              );
            }
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <SmartCareCaseStudy isOpen={isCaseStudyOpen} onClose={() => setIsCaseStudyOpen(false)} />
    </section>
  );
}
