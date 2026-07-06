import React, { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { servicesData, projectsData, skillsList, processSteps } from "./data";
import HeroVisual from "./components/HeroVisual";
import ContactModal from "./components/ContactModal";
import { motion } from "motion/react";
import AboutCodeTransition from "./components/AboutCodeTransition";
import PortfolioGrid from "./components/PortfolioGrid";
import StackedServices from "./components/StackedServices";
import ScrambleText from "./components/ScrambleText";
import FavoriteTools from "./components/FavoriteTools";

const renderIcon = (name: string, size = 18, className = "") => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} className={className} />;
};

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [modalType, setModalType] = useState<"message" | "booking">("message");

  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isMouseVisible, setIsMouseVisible] = useState(false);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("theme") as "dark" | "light") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMouseVisible(true);
    };

    const handleMouseLeave = () => {
      setIsMouseVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const openContact = (type: "message" | "booking") => {
    setModalType(type);
    setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070709] font-sans antialiased text-slate-300 selection:bg-brand-cyan/30 selection:text-white relative overflow-x-hidden">
      
      <motion.div
        className="pointer-events-none fixed -left-[300px] -top-[300px] w-[600px] h-[600px] rounded-full bg-radial from-brand-cyan/8 via-brand-purple/4 to-transparent blur-3xl z-0 hidden lg:block"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          opacity: isMouseVisible ? 1 : 0
        }}
        transition={{
          type: "spring",
          damping: 35,
          stiffness: 100,
          mass: 0.6
        }}
      />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial from-brand-cyan/5 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute top-[1200px] right-0 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-[800px] left-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="absolute inset-0 neon-grid animated-grid pointer-events-none opacity-40 z-0" />

      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#070709]/70 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-purple p-[1px] shadow-[0_0_15px_rgba(0,242,255,0.2)] transition-all duration-300 group-hover:rotate-6 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,242,255,0.4)]">
              <div className="w-full h-full bg-[#070709] rounded-[7px] flex items-center justify-center">
                <span className="font-mono text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">CS</span>
              </div>
            </div>
            <span className="font-mono text-sm tracking-wider font-bold text-white uppercase group-hover:text-brand-cyan transition-colors duration-300">
              <ScrambleText text="CARL SANTIAGO" />
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase font-mono">
            <a href="#services" className="text-slate-400 hover:text-white transition-colors">Services</a>
            <a href="#work" className="text-slate-400 hover:text-white transition-colors">Featured Work</a>
            <a href="#root" className="text-brand-cyan hover:text-brand-cyan/80 transition-colors flex items-center gap-1">
              <span>Home</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            </a>
            <a href="#process" className="text-slate-400 hover:text-white transition-colors">Process</a>
            <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/10 text-slate-400 hover:text-white rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center h-8.5 w-8.5"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Icons.Sun size={15} className="text-amber-400" />
              ) : (
                <Icons.Moon size={15} className="text-indigo-400" />
              )}
            </button>

            <button 
              onClick={() => openContact("message")}
              className="px-4.5 py-2 border border-brand-cyan/30 bg-brand-cyan/5 hover:bg-brand-cyan/15 rounded-xl text-xs font-bold font-mono tracking-wider text-brand-cyan uppercase transition-all duration-200"
            >
              Scale Your Business
            </button>
          </div>
        </div>
      </header>

      <section id="hero" className="relative pt-12 md:pt-20 pb-16 md:pb-24 w-full px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold text-white tracking-tight leading-[1.1]">
              Full-Stack Web Developer & <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">
                GoHighLevel Workflow Expert
              </span>
            </h1>

            <p className="text-slate-400 text-sm md:text-base font-sans leading-relaxed max-w-xl">
              I build modern websites, high-converting funnels, backend workflows, dashboards, and automation systems that help businesses capture leads, organize data, and scale smarter.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#work"
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 font-semibold text-xs tracking-wider uppercase rounded-xl transition-all duration-200"
              >
                View My Work
              </a>
              <button 
                onClick={() => openContact("message")}
                className="px-6 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-dark-void hover:opacity-90 font-bold text-xs tracking-wider uppercase rounded-xl shadow-glow-cyan transition-all duration-200"
              >
                Work With Me
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 max-w-md font-mono text-left">
              <div>
                <span className="text-white font-bold text-xl block">100%</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Operational Precision</span>
              </div>
              <div>
                <span className="text-white font-bold text-xl block">GHL</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Certified Workflows</span>
              </div>
              <div>
                <span className="text-white font-bold text-xl block">Python</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Document OCR Tools</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <HeroVisual />
          </div>
        </div>
      </section>

      <FavoriteTools />

      <section id="about" className="py-16 md:py-24 w-full px-6 md:px-12 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono text-brand-purple tracking-widest uppercase block">ABOUT THE ARCHITECT</span>
            <h2 className="text-3xl font-sans font-bold text-white tracking-tight">
              I Turn Visually Beautiful Code Into Seamless Operational Systems
            </h2>
          </div>
          <AboutCodeTransition />
        </div>
      </section>

      <StackedServices />

      <PortfolioGrid openContact={openContact} />

      <section id="skills" className="py-12 bg-black/40 border-t border-b border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase block mb-1">STABILIZED SYSTEMS</span>
            <h3 className="text-lg font-bold text-white">Full Stack & CRM Skill Inventory</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {skillsList.map((skill) => (
              <span 
                key={skill} 
                className="text-xs font-mono font-semibold bg-white/[0.01] hover:bg-brand-cyan/5 border border-white/5 hover:border-brand-cyan/30 px-3.5 py-2 rounded-xl text-slate-300 hover:text-brand-cyan shadow-sm hover:shadow-[0_0_15px_rgba(0,242,255,0.06)] transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-16 md:py-24 w-full px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 px-2">
          <span className="text-xs font-mono text-brand-purple tracking-widest uppercase block mb-2">METHODOLOGY</span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
            How I Build Digital Systems
          </h2>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            I implement five strict, high-fidelity development chapters to transition static company ideas into resilient pipelines.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {processSteps.map((step) => (
            <div key={step.id} className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 flex flex-col justify-between glass-panel relative group hover:border-white/10 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-extrabold text-white/10 group-hover:text-brand-cyan/20 transition-colors">
                    {step.stepNumber}
                  </span>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    step.color === "cyan" ? "text-brand-cyan bg-brand-cyan/5" : "text-brand-purple bg-brand-purple/5"
                  }`}>
                    {renderIcon(step.iconName, 13)}
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white font-sans tracking-tight">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-[11px] font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="why-me" className="py-16 md:py-24 w-full px-6 md:px-12 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto bg-gradient-to-tr from-[#0a0d14] to-[#120e18] border border-white/10 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase block">THE PHILOSOPHY</span>
            <h2 className="text-3xl font-sans font-bold text-white tracking-tight leading-tight">
              I Build Websites That Work Behind the Scenes
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 font-sans text-slate-300 text-sm md:text-base leading-relaxed">
            <p>
              A website should not only look good. It should help the business capture leads, organize contacts, trigger workflows, send notifications, and make the backend process easier.
            </p>
            <p className="font-semibold text-brand-cyan">
              My strength is connecting design, development, and automation into one complete system.
            </p>
            <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-black/30 p-3 border border-white/5 rounded-xl flex items-center gap-2">
                <Icons.CheckCircle2 className="text-brand-cyan" size={14} />
                <span>Zero manual entry errors</span>
              </div>
              <div className="bg-black/30 p-3 border border-white/5 rounded-xl flex items-center gap-2">
                <Icons.CheckCircle2 className="text-brand-purple" size={14} />
                <span>Instant API notifications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 w-full px-6 md:px-12 border-t border-white/5 relative z-10">
        <div className="max-w-4xl mx-auto bg-dark-void/50 border border-white/5 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden glass-panel">
          <div className="absolute inset-0 bg-radial from-brand-cyan/5 via-transparent to-transparent pointer-events-none" />

          <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase block mb-3">GET IN TOUCH</span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
            Let’s Build a Website That Works Like a System
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Whether you need a GoHighLevel website, backend workflow, dashboard, or custom automation tool, I can help turn your idea into a functional digital system.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
            <button
              onClick={() => openContact("message")}
              className="px-8 py-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-dark-void hover:opacity-95 font-bold text-xs tracking-wider uppercase rounded-xl shadow-glow-cyan transition-all duration-200 hover:scale-[1.02]"
            >
              Send Me a Message
            </button>
          </div>


        </div>
      </section>

      <footer className="border-t border-white/5 bg-[#050507] py-8 pb-28 md:py-8 relative z-10 text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Carl Michael Santiago Portfolio v1.0.0</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} CMSTech. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-5 pt-2 md:hidden">
        <div className="mobile-bottom-nav max-w-md mx-auto bg-[#070709]/80 backdrop-blur-lg border border-white/10 rounded-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)] flex items-center justify-around py-2 px-1 text-slate-400 transition-all duration-300">
          <a href="#root" className="flex flex-col items-center gap-1 flex-1 py-1 text-center hover:text-brand-cyan active:scale-95 transition-all">
            <Icons.Home size={18} />
            <span className="text-[10px] font-mono font-medium tracking-tight">Home</span>
          </a>

          <a href="#services" className="flex flex-col items-center gap-1 flex-1 py-1 text-center hover:text-brand-cyan active:scale-95 transition-all">
            <Icons.Cpu size={18} />
            <span className="text-[10px] font-mono font-medium tracking-tight">Services</span>
          </a>

          <a href="#work" className="flex flex-col items-center gap-1 flex-1 py-1 text-center hover:text-brand-cyan active:scale-95 transition-all">
            <Icons.Layers size={18} />
            <span className="text-[10px] font-mono font-medium tracking-tight">Work</span>
          </a>

          <button onClick={() => openContact("message")} className="flex flex-col items-center gap-1 flex-1 py-1 text-center hover:text-brand-cyan active:scale-95 transition-all cursor-pointer">
            <Icons.Mail size={18} />
            <span className="text-[10px] font-mono font-medium tracking-tight">Contact</span>
          </button>

          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="flex flex-col items-center gap-1 flex-1 py-1 text-center hover:text-brand-cyan active:scale-95 transition-all cursor-pointer">
            {theme === "dark" ? (
              <Icons.Sun size={18} className="text-amber-400 animate-pulse" />
            ) : (
              <Icons.Moon size={18} className="text-indigo-400" />
            )}
            <span className="text-[10px] font-mono font-medium tracking-tight">Theme</span>
          </button>
        </div>
      </div>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
        initialType={modalType}
      />
    </div>
  );
}
