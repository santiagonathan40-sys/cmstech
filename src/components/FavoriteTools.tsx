import React from "react";
import { motion } from "motion/react";

import gohighlevelLogo from "../assets/images/regenerated_image_1782991347681.png";
import reactLogo from "../assets/images/regenerated_image_1782991348301.png";
import typescriptLogo from "../assets/images/regenerated_image_1782991230020.jpg";
import pythonLogo from "../assets/images/regenerated_image_1782990976156.png";
import nodeLogo from "../assets/images/regenerated_image_1782990977035.png";
import postgresqlLogo from "../assets/images/regenerated_image_1782991228389.png";
import tailwindLogo from "../assets/images/regenerated_image_1782990527425.png";
import makeLogo from "../assets/images/regenerated_image_1782990642937.png";
import gitLogo from "../assets/images/regenerated_image_1782991105745.png";
import nextjsLogo from "../assets/images/regenerated_image_1782991106460.png";

interface ToolItem {
  name: string;
  logoUrl: string;
  bgColor: string;
  borderColor: string;
  glowColor: string;
}

// List of favorite tools with local SVG logotypes
const favoriteTools: ToolItem[] = [
  {
    name: "GoHighLevel",
    logoUrl: gohighlevelLogo,
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20 html-light:border-cyan-200",
    glowColor: "rgba(6, 182, 212, 0.2)"
  },
  {
    name: "React.js",
    logoUrl: reactLogo,
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20 html-light:border-blue-200",
    glowColor: "rgba(59, 130, 246, 0.2)"
  },
  {
    name: "TypeScript",
    logoUrl: typescriptLogo,
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20 html-light:border-indigo-200",
    glowColor: "rgba(99, 102, 241, 0.2)"
  },
  {
    name: "Python OCR",
    logoUrl: pythonLogo,
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20 html-light:border-amber-200",
    glowColor: "rgba(245, 158, 11, 0.2)"
  },
  {
    name: "Node.js",
    logoUrl: nodeLogo,
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20 html-light:border-emerald-200",
    glowColor: "rgba(16, 185, 129, 0.2)"
  },
  {
    name: "PostgreSQL",
    logoUrl: postgresqlLogo,
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20 html-light:border-purple-200",
    glowColor: "rgba(168, 85, 247, 0.2)"
  },
  {
    name: "Tailwind CSS",
    logoUrl: tailwindLogo,
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20 html-light:border-pink-200",
    glowColor: "rgba(236, 72, 153, 0.2)"
  },
  {
    name: "Make.com",
    logoUrl: makeLogo,
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20 html-light:border-rose-200",
    glowColor: "rgba(244, 63, 94, 0.2)"
  },
  {
    name: "Git / Github",
    logoUrl: gitLogo,
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20 html-light:border-orange-200",
    glowColor: "rgba(249, 115, 22, 0.2)"
  },
  {
    name: "Next.js",
    logoUrl: nextjsLogo,
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/20 html-light:border-slate-300",
    glowColor: "rgba(255, 255, 255, 0.15)"
  }
];

// Duplicate the array for a truly seamless infinite marquee loop
const doubledTools = [...favoriteTools, ...favoriteTools, ...favoriteTools];

export default function FavoriteTools() {
  return (
    <section id="tools-showcase" className="py-12 md:py-16 w-full px-6 md:px-12 relative z-10 border-t border-white/5 overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight">
          My favorite tools
        </h2>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Scrolling Track */}
        <div className="flex w-max">
          <motion.div
            className="flex gap-6 pr-6"
            animate={{ x: [0, -1000] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
          >
            {doubledTools.map((tool, idx) => {
              return (
                <motion.div
                  key={`${tool.name}-${idx}`}
                  whileHover={{ 
                    y: -5,
                    scale: 1.05,
                    boxShadow: `0 10px 25px -5px ${tool.glowColor}`
                  }}
                  className={`flex items-center gap-3 px-5 py-3.5 rounded-xl border bg-white/[0.01] html-light:bg-white ${tool.borderColor} transition-all duration-300`}
                >
                  <div className={`p-2 rounded-lg ${tool.bgColor} flex items-center justify-center`}>
                    <img 
                      src={tool.logoUrl} 
                      alt={`${tool.name} logo`} 
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                  <span className="text-sm font-sans font-medium text-white html-light:text-slate-800 whitespace-nowrap">
                    {tool.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
