"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-900/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white">
              <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Abir's Tech</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Products</a>
          <a href="#enterprise" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Enterprise</a>
          <a href="#company" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Company</a>
          <a href="#support" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Support</a>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="mailto:contact@abirstech.store" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Contact</a>
          <a href="#products" className="btn-secondary py-2 px-5 text-sm">Request Demo</a>
        </div>
      </div>
    </motion.header>
  );
};
