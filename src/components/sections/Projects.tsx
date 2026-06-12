"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projectsData = [
  {
    title: "SmartCare — AI-Powered Health Assistant",
    type: "Final Year Project",
    description: "A production-grade Android health platform with 3-role RBAC enforced at app and Firestore layers. Features a rule-based AI wellness engine, medication adherence system via FCM, and cloud health records.",
    tags: ["Flutter", "Firebase", "Rule-Based AI", "FCM"],
    github: "https://github.com/Talha-Waheedd/smartcare-fyp",
    link: ""
  },
  {
    title: "Campus Planner — AI Timetable Generator",
    type: "Optimization Engine",
    description: "A constraint-satisfaction scheduling engine designed to resolve multi-variable conflicts (rooms, instructors, time slots) for institutional timetables. Cuts scheduling time from days to minutes.",
    tags: ["Python", "Optimization Algorithms", "Data Processing"],
    github: "",
    link: ""
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-xl">03.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
          <div className="h-[1px] bg-white/10 flex-grow ml-4 max-w-xs"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 hover:border-cyan-400/30 hover:bg-white/10 transition-all flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <Folder className="text-cyan-400 w-10 h-10 stroke-1" />
                <div className="flex gap-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                      <FaGithub size={22} />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink size={22} />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="mb-2 text-cyan-400 text-sm font-mono tracking-wide">{project.type}</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-mono text-gray-500 mt-auto">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
