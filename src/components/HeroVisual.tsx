import React from "react";
import { motion } from "motion/react";
import developerPhoto from "../assets/images/regenerated_image_1782987163052.png";

export default function HeroVisual() {
  return (
    <div id="hero-visual" className="relative w-full aspect-[2/3] max-w-[320px] sm:max-w-[350px] lg:max-w-[380px] mx-auto flex items-center justify-center">
      <div className="absolute -inset-4 bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 rounded-full blur-3xl opacity-70 animate-pulse pointer-events-none" />
      
      <motion.div 
        className="absolute -inset-2 rounded-3xl border border-dashed border-brand-cyan/20 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div 
        className="relative w-full h-full overflow-hidden group select-none"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="relative w-full h-full rounded-3xl overflow-hidden">
          <img 
            src={developerPhoto} 
            alt="Lead Developer Portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>
      </motion.div>
    </div>
  );
}
