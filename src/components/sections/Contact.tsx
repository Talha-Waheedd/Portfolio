"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 max-w-2xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-cyan-400 font-mono text-lg mb-4 block">05. What's Next?</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
        
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
          I'm currently looking for new opportunities in AI/ML engineering and software development. Whether you have a question or just want to say hi, my inbox is always open!
        </p>

        <a 
          href="mailto:talhawaheed477@gmail.com"
          className="inline-block px-8 py-4 bg-transparent text-cyan-400 font-medium border border-cyan-400 rounded-lg hover:bg-cyan-400/10 transition-all hover:-translate-y-1"
        >
          Say Hello
        </a>
      </motion.div>
    </section>
  );
}
