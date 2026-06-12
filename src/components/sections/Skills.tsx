"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "AI / Machine Learning",
    items: ["Python", "Scikit-learn", "Pandas", "NumPy", "AI Agents", "Microsoft Copilot"]
  },
  {
    category: "Frontend & Mobile",
    items: ["Flutter", "Dart", "Android Studio", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"]
  },
  {
    category: "Backend & Databases",
    items: ["Firebase", "MySQL", "REST APIs", "Node.js", "Java", "C++", "C#"]
  },
  {
    category: "Tools & Concepts",
    items: ["Git & GitHub", "Power BI", "OOP", "SDLC", "RBAC", "Secure Data Processing"]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-xl">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Technical Skills</h2>
          <div className="h-[1px] bg-white/10 flex-grow ml-4 max-w-xs"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 hover:border-cyan-400/30 transition-all hover:-translate-y-1 shadow-lg"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-cyan-950/40 text-cyan-300 border border-cyan-800/50 rounded-full text-sm font-medium hover:bg-cyan-900/50 hover:border-cyan-500/50 hover:scale-105 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
