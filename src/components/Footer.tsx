"use client";

import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#030712] border-t border-gray-900 py-12 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-gray-500 text-xs">
        
        {/* Brand Signoff */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-gray-400 font-sans text-sm tracking-tight">Talha Waheed</span>
          <span>Flutter Architect & Creative Engineer</span>
        </div>

        {/* Mid Copyright */}
        <div className="text-center md:text-left select-none">
          © {new Date().getFullYear()} Talha Waheed. All rights reserved.
        </div>

        {/* Right Socials & Actions */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Talha-Waheedd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-500 hover:text-white rounded-full hover:bg-white/5 transition-all"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/talha-waheedd/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-500 hover:text-white rounded-full hover:bg-white/5 transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:talhawaheed477@gmail.com"
            className="p-2 text-gray-500 hover:text-white rounded-full hover:bg-white/5 transition-all"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          
          {/* Divider */}
          <div className="w-px h-5 bg-gray-800" />
          
          {/* Scroll to Top */}
          <button
            onClick={handleScrollToTop}
            className="p-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-full hover:text-white transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
