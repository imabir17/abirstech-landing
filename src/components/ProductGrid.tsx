"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, LineChart, Cloud, Users, Search } from "lucide-react";

export const ProductGrid = () => {
  return (
    <section id="products" className="w-full max-w-6xl mx-auto px-4 pb-32 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Product Portfolio</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Explore our suite of interconnected enterprise tools designed to streamline your operations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* FinFlow Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-2xl p-8 flex flex-col h-full hover:border-blue-500/50 transition-colors duration-500 group cursor-pointer relative overflow-hidden"
          onClick={() => window.location.href = "https://finflow.abirstech.store"}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[60px] group-hover:bg-blue-500/20 transition-colors duration-500 -z-10" />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-900/40 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-500 border border-blue-700/50 shadow-inner">
              <LineChart className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white tracking-tight">FinFlow</h3>
                <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-blue-400 text-sm font-medium mt-1">Financial Operations & Management</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Real-Time Reporting</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Smart Forecasting</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Global Compliance</span>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-700/50 flex justify-between items-center">
            <button className="btn-secondary py-1.5 px-4 text-sm group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Placeholder 1: CloudSync */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 flex flex-col h-full border-slate-800/80 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[60px] -z-10" />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-purple-400 border border-slate-700/50 shadow-inner">
              <Cloud className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white tracking-tight">CloudSync</h3>
              <p className="text-slate-400 text-sm font-medium mt-1">Secure Enterprise Data Integration</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> Hybrid-Cloud Control</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> API Gateway</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> Real-Time Sync</span>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-800 flex justify-between items-center">
            <span className="text-xs font-medium bg-slate-800 text-slate-400 px-3 py-1 rounded-full">In Development</span>
          </div>
        </motion.div>

        {/* Placeholder 2: HRLync */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-8 flex flex-col h-full border-slate-800/80 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[60px] -z-10" />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-emerald-400 border border-slate-700/50 shadow-inner">
              <Users className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white tracking-tight">HRLync</h3>
              <p className="text-slate-400 text-sm font-medium mt-1">Advanced Talent Acquisition</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> Global Payroll</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> Analytics Dashboard</span>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-800 flex justify-between items-center">
            <span className="text-xs font-medium bg-slate-800 text-slate-400 px-3 py-1 rounded-full">In Development</span>
          </div>
        </motion.div>

        {/* Placeholder 3: Insight360 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card rounded-2xl p-8 flex flex-col h-full border-slate-800/80 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[60px] -z-10" />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-indigo-400 border border-slate-700/50 shadow-inner">
              <Search className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white tracking-tight">Insight360</h3>
              <p className="text-slate-400 text-sm font-medium mt-1">Unified Business Analytics</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> 360-degree CX View</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-slate-700"></span> AI Insights</span>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-800 flex justify-between items-center">
            <span className="text-xs font-medium bg-slate-800 text-slate-400 px-3 py-1 rounded-full">In Development</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
