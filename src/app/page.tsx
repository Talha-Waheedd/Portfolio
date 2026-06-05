"use client";

import React, { useState } from "react";
import TerminalPreloader from "@/components/ui/TerminalPreloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import GitHubActivity from "@/components/GitHubActivity";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        /* Boot Preloader Sequence */
        <TerminalPreloader onComplete={() => setIsLoading(false)} />
      ) : (
        /* Main Portfolio Experience */
        <div className="relative min-h-screen">
          {/* Ambient Cyber Background mesh glows */}
          <div className="mesh-bg">
            <div className="mesh-glow-1" />
            <div className="mesh-glow-2" />
            <div className="mesh-glow-3" />
          </div>

          {/* Global Sticky dock Navigation */}
          <Navbar />

          {/* Section Container */}
          <main className="relative">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <GitHubActivity />
            <Experience />
            <Certifications />
            <Achievements />
            <Contact />
          </main>

          {/* Branded Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
