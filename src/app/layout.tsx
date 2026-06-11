import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Talha Waheed | AI/ML Engineer",
  description: "Portfolio of Talha Waheed, Computer Science graduate specializing in AI/ML engineering, data analytics, and Flutter mobile development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <nav className="header-nav">
          <div className="container nav-container">
            <div className="logo">TW.</div>
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </nav>
        {children}
        <footer>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Talha Waheed. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
