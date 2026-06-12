import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-12 text-center text-gray-400">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://github.com/Talha-Waheedd"
            target="_blank"
            rel="noreferrer"
            className="p-3 bg-white/5 rounded-full hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors border border-white/5 hover:border-cyan-400/30"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/talha-waheedd"
            target="_blank"
            rel="noreferrer"
            className="p-3 bg-white/5 rounded-full hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors border border-white/5 hover:border-cyan-400/30"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:talhawaheed477@gmail.com"
            className="p-3 bg-white/5 rounded-full hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors border border-white/5 hover:border-cyan-400/30"
          >
            <Mail size={20} />
          </a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Talha Waheed. All rights reserved.
        </p>
        <p className="text-xs mt-2 text-gray-500">
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
      </div>
    </footer>
  );
}
