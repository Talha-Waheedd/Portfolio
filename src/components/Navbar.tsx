"use client";

import React, { useState, useEffect } from "react";
import { Moon, Sun, Github, Linkedin, FileText, Menu, X } from "lucide-react";

export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync theme
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Scroll spy to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Intro", target: "hero" },
    { label: "About", target: "about" },
    { label: "Skills", target: "skills" },
    { label: "Projects", target: "projects" },
    { label: "Experience", target: "experience" },
    { label: "Contact", target: "contact" }
  ];

  const handleNavClick = (target: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Floating Desktop Dock */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-2 p-2 rounded-full glass-panel shadow-2xl transition-all duration-300">
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleNavClick(item.target)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeSection === item.target
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-800" />

        {/* Socials & Actions */}
        <div className="flex items-center gap-1">
          <a
            href="https://github.com/Talha-Waheedd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/talha-waheedd/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-950/40 border border-cyan-800/40 hover:border-cyan-500 text-cyan-400 text-xs font-semibold rounded-full hover:bg-cyan-900/40 transition-all"
            title="Download CV"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all cursor-pointer"
            title="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Floating Mobile Dock */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden flex flex-col items-end gap-3">
        {isMobileMenuOpen && (
          <div className="flex flex-col gap-2 p-2 rounded-2xl glass-panel shadow-2xl animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className={`px-4 py-2 rounded-xl text-left text-xs font-medium transition-all ${
                  activeSection === item.target
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="w-full h-px bg-gray-800 my-1" />
            <div className="flex justify-around py-1">
              <a href="https://github.com/Talha-Waheedd" target="_blank" className="p-2 text-gray-400 hover:text-white">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/talha-waheedd/" target="_blank" className="p-2 text-gray-400 hover:text-white">
                <Linkedin className="w-4 h-4" />
              </a>
              <button onClick={toggleTheme} className="p-2 text-gray-400 hover:text-white">
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 text-xs font-semibold rounded-xl"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>
        )}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-lg cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </>
  );
}
