import React, { useState, useEffect, useRef } from "react";
import * as Icons from "lucide-react";
import { servicesData } from "../data";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const renderIcon = (name: string, size = 18, className = "") => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} className={className} />;
};

export default function StackedServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: gsap.Context | null = null;

    // A small timeout ensures React has completed painting and matching elements exist in the DOM
    const timer = setTimeout(() => {
      if (!sectionRef.current || !cardsContainerRef.current) return;

      ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".stacked-service-card");
        if (cards.length === 0) return;

        // Reset existing GSAP animations on these cards
        gsap.killTweensOf(cards);

        // 1. Establish the initial stack pile positions with optimized depth offsets
        cards.forEach((card, idx) => {
          if (idx > 0) {
            const depth = Math.min(idx, 3);
            gsap.set(card, {
              scale: 1 - depth * 0.035,
              y: depth * 10,
              rotation: idx % 2 === 0 ? idx * 1.2 : -idx * 1.2,
              opacity: 1 - depth * 0.18,
              transformOrigin: "center center",
              xPercent: 0,
            });
          } else {
            gsap.set(card, {
              scale: 1,
              y: 0,
              rotation: 0,
              opacity: 1,
              transformOrigin: "center center",
              xPercent: 0,
            });
          }
        });

        // 2. Build ScrollTrigger timeline with pinning
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=350%", // Extended scroll area to give the unstacking ample breathing room
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Update active index proportionally based on self.progress
              const progress = self.progress;
              // Map progress to card indexes (0 to cards.length - 1)
              const idx = Math.min(Math.floor(progress * cards.length), cards.length - 1);
              setActiveIndex(idx);
            }
          }
        });

        // 3. Chain unstacking animations with robust scaling and smooth exits
        cards.forEach((card, i) => {
          if (i < cards.length - 1) {
            const nextCard = cards[i + 1];
            // Alternate slide-out directions for an organic "shuffling deck" effect
            const direction = i % 2 === 0 ? -1 : 1;

            // Slide the current card away (unstacking)
            tl.to(card, {
              xPercent: direction * 140,
              rotation: direction * 15,
              opacity: 0,
              duration: 1,
              ease: "power2.inOut",
            }, i);

            // Bring the next card to active focus
            tl.to(nextCard, {
              scale: 1,
              y: 0,
              rotation: 0,
              opacity: 1,
              duration: 1,
              ease: "power2.inOut",
            }, i);

            // Update deeper cards' positions dynamically
            for (let j = i + 2; j < cards.length; j++) {
              const deeperCard = cards[j];
              const depthIdx = j - (i + 1);
              const depth = Math.min(depthIdx, 3);
              tl.to(deeperCard, {
                scale: 1 - depth * 0.035,
                y: depth * 10,
                opacity: 1 - depth * 0.18,
                duration: 1,
                ease: "power2.inOut",
              }, i);
            }
          }
        });

        // 4. Trail/Hold Step: Prevents the page from scrolling down immediately upon reaching the last card.
        // It provides an extra scroll step (duration: 1.5) where the last card remains fully visible and active 
        // while pinned, before allowing the page to proceed down to the next section.
        tl.to({}, { duration: 1.5 });

      }, sectionRef);
    }, 50);

    return () => {
      clearTimeout(timer);
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  return (
    <section 
      id="services" 
      ref={sectionRef} 
      className="relative z-20 w-full bg-[#070709] border-t border-white/5 h-screen overflow-hidden flex items-center justify-center"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-10 lg:gap-16 py-4 sm:py-8 lg:py-12 h-full max-h-[95vh] lg:max-h-none justify-evenly">
          
          {/* Left: Text & Info Column */}
          <div className="flex-shrink-0 lg:w-[45%] space-y-3 sm:space-y-4 lg:space-y-6 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            
            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-sans font-bold text-white tracking-tight leading-tight">
                Comprehensive Digital Architect Solutions
              </h2>
              <p className="text-slate-400 text-[11px] sm:text-xs md:text-sm lg:text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                I build complete software architectures that take care of your front-end experience and back-office pipelines automatically.
              </p>
            </div>

            {/* Active Card Quick Info (Visible on Desktop / Tablet Landscape / Tablet Portrait) */}
            <div className="hidden sm:block lg:block pt-3 lg:pt-4 border-t border-white/5 space-y-2 lg:space-y-3.5 max-w-md mx-auto lg:mx-0 text-left">
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest block text-center sm:text-left">
                ACTIVE CAPABILITY DETAILS
              </span>
              <div className="bg-[#0c0d12]/60 border border-white/5 rounded-xl p-3 sm:p-4 flex gap-3 items-start">
                <div className={`p-1.5 sm:p-2 rounded-lg flex-shrink-0 ${
                  servicesData[activeIndex].color === "cyan" 
                    ? "bg-brand-cyan/5 text-brand-cyan border border-brand-cyan/10" 
                    : "bg-brand-purple/5 text-brand-purple border border-brand-purple/10"
                }`}>
                  {renderIcon(servicesData[activeIndex].iconName, 16)}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-white text-xs font-bold font-sans">
                    {servicesData[activeIndex].title}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 leading-relaxed font-sans">
                    {servicesData[activeIndex].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Pile of Stacked Cards */}
          <div className="flex-grow w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[450px] h-[220px] sm:h-[280px] md:h-[300px] lg:h-[350px] mx-auto flex items-center justify-center min-h-0 relative">
            <div 
              ref={cardsContainerRef} 
              className="relative w-full h-full flex items-center justify-center"
            >
              {servicesData.map((service, idx) => (
                <div
                  key={service.id}
                  className="stacked-service-card absolute w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] h-[190px] sm:h-[240px] md:h-[260px] lg:h-[290px] bg-[#0d0e14]/95 border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.7)] select-none transition-colors duration-300 hover:border-white/20"
                  style={{ zIndex: servicesData.length - idx }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/5 via-transparent to-brand-purple/5 opacity-10 pointer-events-none rounded-2xl" />
                  
                  <div className="space-y-2 sm:space-y-3 lg:space-y-4 relative z-10">
                    <div className={`w-8 h-8 sm:w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                      service.color === "cyan" 
                        ? "bg-brand-cyan/5 border-brand-cyan/20 text-brand-cyan" 
                        : "bg-brand-purple/5 border-brand-purple/20 text-brand-purple"
                    }`}>
                      {renderIcon(service.iconName, 15)}
                    </div>
                    <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white font-sans tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 text-[10px] sm:text-xs md:text-sm font-sans leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-white/5 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-slate-500 relative z-10">
                    <span>SYSTEM_NODE: 0{service.id}</span>
                    <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase">
                      <span>CAPABILITY_NODE</span>
                      <Icons.ArrowRight size={10} className="text-brand-cyan" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
