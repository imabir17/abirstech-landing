"use client";

import React from "react";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative w-full pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col items-center text-center px-4 overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-gradient-to-r from-blue-600/30 to-purple-600/30 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-full max-w-xl h-[300px] bg-cyan-500/20 blur-[80px] rounded-full pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl z-10"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-white leading-tight">
          Unifying Enterprise <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 glow-text">
            Innovation.
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          A powerhouse of premium SaaS solutions for seamless scalability, security, and global growth. One ecosystem, endless possibilities.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#products" className="btn-primary w-full sm:w-auto text-lg px-8">
            Explore Our Suite
          </a>
          <a href="mailto:contact@abirstech.store" className="btn-secondary w-full sm:w-auto text-lg px-8">
            Book a Consultation
          </a>
        </div>
      </motion.div>
    </section>
  );
};
