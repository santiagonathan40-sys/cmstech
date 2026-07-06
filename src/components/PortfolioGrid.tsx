import React, { useState } from "react";
import * as Icons from "lucide-react";
import { projectsData } from "../data";
import { motion, AnimatePresence } from "motion/react";

const renderIcon = (name: string, size = 18, className = "") => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} className={className} />;
};

interface PortfolioGridProps {
  openContact: (type: "message" | "booking") => void;
}

export default function PortfolioGrid({ openContact }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string; alt: string } | null>(null);

  const categories = ["All", "GoHighLevel Ecosystem", "Web Application", "Python Automation"];
  
  const filteredProjects = activeCategory === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-16 md:py-24 w-full px-6 md:px-12 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-xs font-mono text-brand-purple tracking-widest uppercase block mb-2">PORTFOLIO REGISTRY</span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
            Featured Systems & Deployments
          </h2>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase border transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan shadow-[0_0_15px_rgba(0,242,255,0.1)]"
                  : "bg-white/[0.01] border-white/5 text-slate-400 hover:text-white hover:border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={project.id}
              className="bg-[#0c0d12]/50 border border-white/5 rounded-2xl overflow-hidden glass-panel flex flex-col group hover:border-white/10 transition-colors duration-300 shadow-xl"
            >
              {project.imageUrl && (
                project.externalUrl ? (
                  <a 
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-video w-full overflow-hidden border-b border-white/5 bg-black/40 cursor-pointer"
                  >
                    <img 
                      src={project.imageUrl} 
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                    <span className="absolute bottom-3 left-4 text-[10px] font-mono uppercase bg-[#070709] border border-white/10 px-2.5 py-1 rounded text-slate-400">
                      {project.category}
                    </span>
                    <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Icons.ExternalLink size={12} />
                    </div>
                  </a>
                ) : (
                  <div 
                    className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-black/40 cursor-zoom-in"
                    onClick={() => setSelectedImage({ src: project.imageUrl, title: project.title, alt: project.imageAlt })}
                  >
                    <img 
                      src={project.imageUrl} 
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                    <span className="absolute bottom-3 left-4 text-[10px] font-mono uppercase bg-[#070709] border border-white/10 px-2.5 py-1 rounded text-slate-400">
                      {project.category}
                    </span>
                  </div>
                )
              )}

              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white font-sans tracking-tight group-hover:text-brand-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm font-sans leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono bg-white/5 px-2.5 py-1 rounded text-slate-300 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {project.id === 4 ? (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                        <Icons.CheckCircle2 size={12} />
                        <span>Workflow integration live</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                        <Icons.CheckCircle2 size={12} />
                        <span>Live deployment active</span>
                      </span>
                    )}

                    {project.externalUrl ? (
                      <a 
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-cyan hover:text-brand-cyan/80 transition-colors text-[10px] font-mono flex items-center gap-1 uppercase font-semibold cursor-pointer"
                      >
                        <span>{project.buttonText || "Visit website"}</span>
                        <Icons.ArrowUpRight size={11} />
                      </a>
                    ) : (
                      <button 
                        onClick={() => openContact("booking")}
                        className="text-slate-400 hover:text-brand-cyan transition-colors text-[10px] font-mono flex items-center gap-1 uppercase cursor-pointer"
                      >
                        <span>Inquire Blueprint</span>
                        <Icons.ArrowUpRight size={11} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox / Full View Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8 backdrop-blur-md cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[85vh] bg-[#0c0d12] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                aria-label="Close full view"
              >
                <Icons.X size={20} />
              </button>

              {/* Image Container */}
              <div className="w-full h-full overflow-hidden flex items-center justify-center bg-black/40 p-2 min-h-[300px] md:min-h-[450px]">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                />
              </div>

              {/* Title & Info */}
              <div className="p-6 bg-[#070709] border-t border-white/5">
                <h3 className="text-lg font-bold text-white font-sans tracking-tight">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
