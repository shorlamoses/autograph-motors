"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";

const heroImages =[
  "/images/hero/escalade.jpg",
  "/images/hero/lexus-lx.jpg",
  "/images/hero/bmw-7.jpg"
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slider logic: change image every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[90vh] flex flex-col items-center justify-center bg-onyx overflow-hidden">
      
      {/* Cinematic Auto-Sliding Background Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          {heroImages.map((src, index) => (
            index === currentIndex && (
              <motion.div
                key={src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }} // Kept at 0.6 to maintain text legibility
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }} // Slow, expensive fade
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${src}')` }}
              />
            )
          ))}
        </AnimatePresence>
      </div>
      
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/40 via-onyx/20 to-onyx/90 z-0" />

      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center mt-16">
        
        {/* Headlines */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-4 mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-pearl max-w-4xl mx-auto leading-tight">
            The Standard of Automotive Excellence.
          </h1>
          <p className="text-lg text-pearl/80 max-w-2xl mx-auto font-body">
            Hand-picked, rigorously inspected vehicles for the Nigerian market. Zero compromises on quality.
          </p>
        </motion.div>

        {/* Glassmorphic Search Engine */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-3 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-3 shadow-2xl"
        >
          {/* Make Filter */}
          <div className="relative w-full md:w-1/3 flex items-center bg-white/5 rounded-xl md:rounded-full px-5 py-3 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="flex flex-col w-full">
              <span className="text-[10px] uppercase tracking-wider text-pearl/60 font-semibold">Make</span>
              <select className="bg-transparent text-pearl font-medium outline-none appearance-none cursor-pointer w-full">
                <option value="" className="text-onyx">All Makes</option>
                <option value="mercedes" className="text-onyx">Mercedes-Benz</option>
                <option value="lexus" className="text-onyx">Lexus</option>
                <option value="toyota" className="text-onyx">Toyota</option>
                <option value="bmw" className="text-onyx">BMW</option>
                <option value="audi" className="text-onyx">Audi</option>
                <option value="cadillac" className="text-onyx">Cadillac</option>
                <option value="range-rover" className="text-onyx">Land Rover</option>
              </select>
            </div>
            <ChevronDown className="absolute right-4 w-4 h-4 text-pearl/60 group-hover:text-pearl transition-colors" />
          </div>

          <div className="hidden md:block w-px h-10 bg-white/20" />

          {/* Model Filter */}
          <div className="relative w-full md:w-1/3 flex items-center bg-white/5 rounded-xl md:rounded-full px-5 py-3 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="flex flex-col w-full">
              <span className="text-[10px] uppercase tracking-wider text-pearl/60 font-semibold">Model</span>
              <select className="bg-transparent text-pearl font-medium outline-none appearance-none cursor-pointer w-full">
                <option value="" className="text-onyx">Any Model</option>
                <option value="escalade" className="text-onyx">Escalade</option>
                <option value="lx" className="text-onyx">LX 570 / 600</option>
                <option value="x7" className="text-onyx">X7 / 7 Series</option>
                <option value="prado" className="text-onyx">Land Cruiser</option>
              </select>
            </div>
            <ChevronDown className="absolute right-4 w-4 h-4 text-pearl/60 group-hover:text-pearl transition-colors" />
          </div>

          <div className="hidden md:block w-px h-10 bg-white/20" />

          {/* Budget Filter */}
          <div className="relative w-full md:w-1/3 flex items-center bg-white/5 rounded-xl md:rounded-full px-5 py-3 hover:bg-white/10 transition-colors cursor-pointer group">
            <div className="flex flex-col w-full">
              <span className="text-[10px] uppercase tracking-wider text-pearl/60 font-semibold">Max Budget</span>
              <select className="bg-transparent text-pearl font-medium outline-none appearance-none cursor-pointer w-full">
                <option value="" className="text-onyx">No Limit</option>
                <option value="50" className="text-onyx">₦50,000,000</option>
                <option value="100" className="text-onyx">₦100,000,000</option>
                <option value="200" className="text-onyx">₦200,000,000</option>
                <option value="300" className="text-onyx">₦300,000,000+</option>
              </select>
            </div>
            <ChevronDown className="absolute right-4 w-4 h-4 text-pearl/60 group-hover:text-pearl transition-colors" />
          </div>

          {/* Search Button */}
          <button className="w-full md:w-auto bg-obsidian text-pearl px-8 py-4 rounded-xl md:rounded-full font-medium flex items-center justify-center gap-2 hover:bg-red-900 transition-colors shrink-0">
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </motion.div>

      </div>
    </div>
  );
}