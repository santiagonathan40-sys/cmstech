import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";

interface Token {
  text: string;
  type: "keyword" | "function" | "string" | "comment" | "variable" | "operator" | "plain";
}

const pythonTokens: Token[] = [
  { text: "def ", type: "keyword" },
  { text: "get_architect_profile", type: "function" },
  { text: "():\n    ", type: "plain" },
  { text: "role", type: "variable" },
  { text: " = ", type: "operator" },
  { text: '"Full-Stack Web Developer"', type: "string" },
  { text: "\n    ", type: "plain" },
  { text: "specialties", type: "variable" },
  { text: " = [\n        ", type: "plain" },
  { text: '"Modern Frontends (React / Tailwind)"', type: "string" },
  { text: ",\n        ", type: "plain" },
  { text: '"GoHighLevel Website Builds & Funnels"', type: "string" },
  { text: ",\n        ", type: "plain" },
  { text: '"CRM Custom Workflows & API Pipelines"', type: "string" },
  { text: "\n    ]\n    \n    ", type: "plain" },
  { text: "backend", type: "variable" },
  { text: " = {\n        ", type: "plain" },
  { text: '"logic"', type: "string" },
  { text: ": ", type: "plain" },
  { text: '"Python Automation Scripts"', type: "string" },
  { text: ",\n        ", type: "plain" },
  { text: '"tools"', type: "string" },
  { text: ": ", type: "plain" },
  { text: '"Document OCR & AI Integrations"', type: "string" },
  { text: "\n    }\n    \n    ", type: "plain" },
  { text: "def ", type: "keyword" },
  { text: "execute_mission", type: "function" },
  { text: "(ideas):\n        ", type: "plain" },
  { text: "return ", type: "keyword" },
  { text: "turn_into_seamless_operations", type: "function" },
  { text: "(ideas)\n        \n    ", type: "plain" },
  { text: "return ", type: "keyword" },
  { text: '"Ready to construct operational excellence."', type: "string" }
];

const totalCharLength = pythonTokens.reduce((sum, token) => sum + token.text.length, 0);

export default function AboutCodeTransition() {
  const [mode, setMode] = useState<"idle" | "typing" | "running" | "transitioning" | "text">("idle");
  const [visibleChars, setVisibleChars] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode !== "idle") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMode("typing");
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== "typing") return;

    setVisibleChars(0);
    const interval = setInterval(() => {
      setVisibleChars((prev) => {
        const next = prev + 18;
        if (next >= totalCharLength) {
          return totalCharLength;
        }
        return next;
      });
    }, 10);

    return () => clearInterval(interval);
  }, [mode]);

  useEffect(() => {
    if (mode === "typing" && visibleChars >= totalCharLength) {
      const timer = setTimeout(() => {
        setMode("running");
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [mode, visibleChars]);

  useEffect(() => {
    if (mode !== "running") return;

    setLogs([]);
    const executionLogs = [
      "Initializing execution environment...",
      "Importing system dependencies...",
      "Running get_architect_profile()...",
      "Parsing variables & credentials...",
      "Success: Ready to construct operational excellence.",
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < executionLogs.length) {
        const nextLog = executionLogs[currentLogIndex];
        setLogs((prev) => [...prev, nextLog]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setMode("transitioning");
        }, 200);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [mode]);

  useEffect(() => {
    if (mode !== "transitioning") return;

    const timer = setTimeout(() => {
      setMode("text");
    }, 500);

    return () => clearTimeout(timer);
  }, [mode]);

  const handleReplay = () => {
    setLogs([]);
    setVisibleChars(0);
    setMode("typing");
  };

  const handleShowText = () => {
    setMode("text");
  };

  const renderCode = () => {
    let charCount = 0;
    const elements: React.ReactNode[] = [];

    for (let i = 0; i < pythonTokens.length; i++) {
      const token = pythonTokens[i];
      const remainingChars = visibleChars - charCount;

      if (remainingChars <= 0) break;

      const chunk = token.text.substring(0, remainingChars);
      charCount += chunk.length;

      let colorClass = "text-slate-300";
      if (token.type === "keyword") colorClass = "text-brand-cyan font-semibold";
      else if (token.type === "function") colorClass = "text-amber-300 font-medium";
      else if (token.type === "string") colorClass = "text-emerald-400";
      else if (token.type === "comment") colorClass = "text-slate-500 italic";
      else if (token.type === "variable") colorClass = "text-purple-400";
      else if (token.type === "operator") colorClass = "text-pink-400";

      elements.push(
        <span key={i} className={colorClass}>
          {chunk}
        </span>
      );
    }

    if (visibleChars < totalCharLength) {
      elements.push(
        <span key="cursor" className="inline-block w-2 h-4 bg-brand-cyan/80 animate-pulse ml-0.5" />
      );
    }

    return elements;
  };

  return (
    <div 
      ref={containerRef}
      className="lg:col-span-7 bg-white/[0.01] border border-white/5 rounded-2xl p-6 md:p-8 font-sans text-slate-400 text-sm md:text-base leading-relaxed space-y-4 glass-panel relative overflow-hidden flex flex-col justify-between min-h-[360px]"
    >
      {mode === "transitioning" && (
        <motion.div 
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent shadow-[0_0_15px_#00f2fe] z-20 pointer-events-none"
          initial={{ top: "0%" }}
          animate={{ top: "100%" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      )}

      <div className="flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {(mode === "idle" || mode === "typing" || mode === "running" || mode === "transitioning") && (
            <motion.div
              key="code-console"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: 0.4 }}
              className="w-full font-mono text-xs md:text-[13px] leading-relaxed text-left space-y-4"
            >
              <div className="bg-[#0c0c10] border border-white/5 rounded-xl p-4 md:p-5 overflow-x-auto shadow-inner min-h-[190px]">
                <pre className="whitespace-pre">{renderCode()}</pre>
              </div>

              {(mode === "running" || logs.length > 0) && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black/40 border border-white/5 rounded-lg p-3 font-mono text-[10px] md:text-xs text-brand-cyan/80 space-y-1"
                >
                  {logs.map((log, index) => (
                    <div key={index} className="flex items-center gap-1.5">
                      <span className="text-slate-600">&gt;&gt;&gt;</span>
                      <span className={index === logs.length - 1 && log && log.includes("Success") ? "text-emerald-400 font-semibold" : ""}>
                        {log}
                      </span>
                    </div>
                  ))}
                  {mode === "running" && (
                    <div className="flex h-2.5 items-center mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping mr-2" />
                      <span className="text-slate-500 animate-pulse">PROCESSING_BUFFER...</span>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}

          {mode === "text" && (
            <motion.div
              key="text-prose"
              initial={{ opacity: 0, y: 8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-5 text-left text-slate-300"
            >
              <p className="text-sm md:text-base leading-relaxed">
                I am a <strong className="text-white font-semibold">full-stack web developer</strong> specializing in modern websites, GoHighLevel website builds, backend workflows, CRM automations, dashboards, and custom Python tools.
              </p>
              <p className="font-semibold text-white text-sm md:text-base leading-relaxed">
                I help businesses turn ideas into functional digital systems that are visually strong and operationally useful.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-brand-cyan font-mono uppercase tracking-wider">
                <Icons.CheckCircle size={14} className="text-brand-cyan" />
                <span>Connecting Design, Development, and Automation.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-slate-600">
        <div className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${mode === "text" ? "bg-emerald-500" : "bg-brand-cyan animate-pulse"}`} />
          <span>PORT_STATUS: STABLE</span>
        </div>
        <div>
          <span>ENV_REF: PROD_PROSE_LOCALE</span>
        </div>
      </div>
    </div>
  );
}
