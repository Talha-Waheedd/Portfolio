"use client";

import React, { useRef, useState } from "react";

interface GlowEffectProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowEffect({ children, className = "", glowColor = "var(--accent-indigo)" }: GlowEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsFocused(true)}
      onPointerLeave={() => setIsFocused(false)}
      className={`relative overflow-hidden ${className}`}
      style={
        {
          "--mouse-x": `${coords.x}px`,
          "--mouse-y": `${coords.y}px`,
          "--glow-color": glowColor,
        } as React.CSSProperties
      }
    >
      {/* Glow Layer */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), var(--glow-color), transparent 80%)`,
          opacity: isFocused ? 0.12 : 0,
        }}
      />
      {/* Inner Border Glow Grid */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] border border-transparent transition-opacity duration-300"
        style={{
          background: `radial-gradient(150px circle at var(--mouse-x) var(--mouse-y), var(--glow-color), transparent 60%)`,
          maskImage: "linear-gradient(black, black) exclude, linear-gradient(black, black)",
          WebkitMaskImage: "linear-gradient(black, black) exclude, linear-gradient(black, black)",
          maskComposite: "exclude",
          WebkitMaskComposite: "source-out",
          opacity: isFocused ? 1 : 0,
          borderWidth: "1px",
        }}
      />
      {children}
    </div>
  );
}
