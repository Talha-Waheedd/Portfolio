"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono text-xl">01.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
          <div className="h-[1px] bg-white/10 flex-grow ml-4 max-w-xs"></div>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 md:p-10 hover:border-cyan-400/30 transition-colors shadow-xl">
          <div className="prose prose-invert max-w-none text-gray-300 text-lg leading-relaxed space-y-6">
            <p>
              I am a passionate software engineer with a strong foundation in <strong className="text-white">Artificial Intelligence</strong> and <strong className="text-white">Machine Learning</strong>. My recent focus has been on building production-grade mobile platforms backed by sophisticated rule-based AI engines and secure backend architectures.
            </p>
            <p>
              Beyond coding, I've had the privilege of organizing tech events and instructing students in programming fundamentals, fostering a collaborative learning environment. I believe in writing clean, maintainable code and building products that provide real value.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
