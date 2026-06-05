"use client";

import React from "react";
import { Award, CheckCircle, ExternalLink } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

interface CertItem {
  name: string;
  provider: string;
  date: string;
  credentialId?: string;
  link?: string;
}

export default function Certifications() {
  const certs: CertItem[] = [
    {
      name: "Flutter Application Development",
      provider: "Google Developer Group & Coursera",
      date: "Nov 2024",
      credentialId: "FL-DART-5889",
      link: "https://github.com/Talha-Waheedd"
    },
    {
      name: "Machine Learning Specialization",
      provider: "DeepLearning.AI & Stanford Online",
      date: "Aug 2024",
      credentialId: "ML-SPEC-2478",
      link: "https://github.com/Talha-Waheedd"
    },
    {
      name: "Version Control and Git Systems",
      provider: "Meta Career Certificates",
      date: "Jun 2024",
      credentialId: "GIT-META-1049",
      link: "https://github.com/Talha-Waheedd"
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#030712]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Credentials</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <GlowEffect key={idx} glowColor="var(--accent-indigo)" className="rounded-2xl p-[1px] glass-panel shadow-md h-full">
              <div className="bg-[#0b0f19]/90 rounded-2xl p-6 flex flex-col justify-between h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-900/50 text-indigo-400">
                      <Award className="w-5 h-5" />
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-gray-500 hover:text-white rounded-md hover:bg-white/5 transition-all"
                        title="Verify Credential"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-base font-bold text-gray-200 mb-1 leading-snug">{cert.name}</h3>
                    <span className="text-xs text-cyan-400 font-semibold block">{cert.provider}</span>
                  </div>
                </div>

                <div className="border-t border-gray-800/80 mt-6 pt-4 flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span>Issued: {cert.date}</span>
                  {cert.credentialId && (
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-indigo-500" />
                      <span>{cert.credentialId}</span>
                    </span>
                  )}
                </div>
              </div>
            </GlowEffect>
          ))}
        </div>
      </div>
    </section>
  );
}
