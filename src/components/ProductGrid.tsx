"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, LineChart, FileText } from "lucide-react";

export const ProductGrid = () => {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 pb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* FinFlow Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 flex flex-col h-full hover:border-blue-500/50 transition-colors duration-300 group cursor-pointer"
          onClick={() => window.location.href = "https://finflow.abirstech.store"}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300">
              <LineChart className="w-6 h-6" />
            </div>
            <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
          </div>
          
          <h3 className="text-2xl font-bold mb-2">FinFlow</h3>
          <p className="text-slate-400 text-sm mb-6 flex-grow">
            Enterprise-grade financial tracking and pixel-perfect PDF statement generation for modern teams.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs font-medium bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">Next.js</span>
            <span className="text-xs font-medium bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">Supabase</span>
            <span className="text-xs font-medium bg-blue-900/30 text-blue-300 px-2.5 py-1 rounded-md border border-blue-800/50">Flagship</span>
          </div>
          
          <a href="https://finflow.abirstech.store" className="btn-primary w-full group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            Test Drive
          </a>
        </motion.div>

        {/* Coming Soon Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card rounded-2xl p-6 flex flex-col h-full border-dashed border-slate-700 opacity-60"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-500">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-2 text-slate-500">Project Beta</h3>
          <p className="text-slate-500 text-sm mb-6 flex-grow">
            Currently brewing in the lab. It's either going to be revolutionary or completely useless. Stay tuned.
          </p>
          
          <div className="mt-auto pt-6 border-t border-slate-800">
            <span className="text-sm font-medium text-slate-500">Coming Soon...</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
