"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    title: "Computer and Programming Instructor",
    company: "Bakhtawar Bhutto Institute of Information Technology",
    period: "July 2025 — Present",
    points: [
      "Delivered structured instruction in CS fundamentals and programming (Python, Java) to 30+ students per batch.",
      "Designed curriculum covering SDLC, OOP concepts, and practical problem-solving.",
      "Mentored students in real-world project development from requirement analysis to debugging."
    ]
  },
  {
    title: "Tech Event Organizer",
    company: "Sukkur IBA University",
    period: "2023 — 2024",
    points: [
      "Coordinated 3+ university-wide technical events for 200+ attendees, managing logistics under tight constraints.",
      "Collaborated with cross-functional teams to ensure smooth execution and high attendee satisfaction."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-xl">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
          <div className="h-[1px] bg-white/10 flex-grow ml-4 max-w-xs"></div>
        </div>

        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-baseline">
                <div className="mb-2 md:mb-0 md:col-span-1 text-gray-500 font-mono text-sm uppercase tracking-wider md:text-right">
                  {exp.period}
                </div>
                
                <div className="md:col-span-3 relative bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-colors shadow-lg group">
                  {/* Timeline indicator for mobile */}
                  <div className="absolute left-0 top-8 w-px h-full bg-white/10 md:hidden -ml-8"></div>
                  <div className="absolute left-0 top-8 w-3 h-3 rounded-full bg-cyan-400 md:hidden -ml-[38px] border-4 border-[#0d0d12]"></div>
                  
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {exp.title}
                  </h3>
                  <div className="text-cyan-400 font-medium mb-4 flex items-center gap-2">
                    <Briefcase size={16} />
                    {exp.company}
                  </div>
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="text-gray-400 leading-relaxed flex items-start">
                        <span className="text-cyan-500 mr-2 mt-1.5 text-xs">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
