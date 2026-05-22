"use client";

import React from "react";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="w-full py-24 md:py-32 flex flex-col items-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Abir.</span>
        </h1>
        
        <div className="space-y-6 text-lg md:text-xl text-slate-300 leading-relaxed font-light">
          <p>
            I juggle a Computer Science degree and a day job, but I still love building practical tools I can actually use.
          </p>
          <p>
            Since the 24-hour day is a scam and my free time is virtually non-existent, I’ve partnered up with AI to do the heavy lifting—and honestly, I’m pretty good at telling it what to do 😉.
          </p>
          <p>
            Feel free to test-drive my current projects below. Enjoy them for free while you can, because only God knows when I'll succumb to capitalism and slap a paywall on them!
          </p>
        </div>
      </motion.div>
    </section>
  );
};
