'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, CheckCircle, Users, BarChart3, Star } from 'lucide-react';
import { Button } from './ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-grid-pattern">
      {/* Background spotlights */}
      <div className="glow-spotlight top-1/4 -left-20" />
      <div className="glow-spotlight-cyan bottom-10 right-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-brand-purple dark:text-brand-cyan mb-6 shadow-sm shadow-slate-100/5 dark:shadow-black/25"
          >
            <Sparkles className="w-4.5 h-4.5 text-brand-purple dark:text-brand-cyan animate-pulse" />
            <span>Digital Marketing, AI Automation & Growth Solutions</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6"
          >
            Accelerate Your Business Growth with{' '}
            <span className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan bg-clip-text text-transparent">
              Digital Marketing & AI
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-8 leading-relaxed font-medium"
          >
            We help businesses generate more leads, increase sales, improve online visibility, and automate marketing through AI-powered solutions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
          >
            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2 group">
                Get Free Marketing Audit
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                Schedule Consultation
              </Button>
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full border-t border-slate-200 dark:border-white/10 pt-8"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-4">
              TRUSTED BY LEADING BUSINESSES & CERTIFIED PARTNERS
            </p>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 opacity-70 dark:opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
              
              {/* Google Partner */}
              <div className="flex items-center gap-2 font-sans font-bold text-slate-700 dark:text-slate-300">
                <span className="text-red-500">G</span>
                <span className="text-blue-500">o</span>
                <span className="text-yellow-500">o</span>
                <span className="text-blue-500">g</span>
                <span className="text-green-500">l</span>
                <span className="text-red-500">e</span>
                <span className="text-xs border border-slate-300 dark:border-white/20 px-1 py-0.2 rounded font-sans uppercase text-slate-500">Partner</span>
              </div>

              {/* Meta Business Partner */}
              <div className="flex items-center gap-1.5 font-sans font-extrabold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                <span className="w-5.5 h-5.5 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-sans font-black">M</span>
                <span>Meta Business Partner</span>
              </div>

              {/* HubSpot Certified */}
              <div className="flex items-center gap-1.5 font-sans font-bold text-slate-800 dark:text-slate-200">
                <span className="w-5 h-5 rounded bg-orange-500 flex items-center justify-center text-white text-xs">H</span>
                <span>HubSpot Certified</span>
              </div>
              
            </div>
          </motion.div>

        </div>

        {/* Right Column: Animated Dashboard Mockup */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
            className="w-full max-w-[440px] aspect-square relative"
          >
            {/* Ambient glows behind dashboard */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-purple/20 via-brand-blue/10 to-brand-cyan/20 rounded-[40px] blur-2xl opacity-60 dark:opacity-80 animate-pulse-slow" />
            
            {/* Dashboard Wrapper */}
            <div className="w-full h-full glass rounded-[36px] border border-slate-200 dark:border-white/10 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500/80" />
                  <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80" />
                  <span className="w-3.5 h-3.5 rounded-full bg-green-500/80" />
                </div>
                <div className="px-3.5 py-1.2 rounded-full bg-slate-100 dark:bg-white/5 text-xs text-slate-500 dark:text-slate-400 font-semibold border border-slate-200 dark:border-white/5">
                  Growth Live Analytics
                </div>
              </div>

              {/* Main Metric */}
              <div className="my-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Monthly Generated Leads
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    12,485
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-emerald-500 flex items-center gap-0.5">
                    <TrendingUp className="w-4 h-4" />
                    +48.3%
                  </span>
                </div>
              </div>

              {/* Animated Chart */}
              <div className="flex-1 min-h-[140px] relative mt-2 flex items-end">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 320 120">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="320" y2="30" stroke="rgba(148, 163, 184, 0.08)" strokeDasharray="4 4" />
                  <line x1="0" y1="70" x2="320" y2="70" stroke="rgba(148, 163, 184, 0.08)" strokeDasharray="4 4" />
                  <line x1="0" y1="110" x2="320" y2="110" stroke="rgba(148, 163, 184, 0.08)" strokeDasharray="4 4" />

                  {/* Gradient Area under Path */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#2563eb" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Area fill path */}
                  <motion.path
                    d="M 10 110 Q 50 80, 90 90 T 170 40 T 250 50 T 310 10 L 310 115 L 10 115 Z"
                    fill="url(#chartGradient)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />

                  {/* Curved Path */}
                  <motion.path
                    d="M 10 110 Q 50 80, 90 90 T 170 40 T 250 50 T 310 10"
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.2, ease: "easeInOut", delay: 0.3 }}
                  />

                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="50%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>

                  {/* Dots/Anchors */}
                  <motion.circle
                    cx="310"
                    cy="10"
                    r="6"
                    fill="#06b6d4"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 2.3 }}
                    className="shadow-md shadow-brand-cyan/50"
                  />
                </svg>

                {/* Floating Metrics Badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.8, duration: 0.5 }}
                  className="absolute top-2 right-4 glass px-3 py-1.5 rounded-full border border-emerald-500/20 text-emerald-500 text-xs font-bold flex items-center gap-1 shadow-md shadow-black/10 animate-bounce"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>300% Growth Goal Met</span>
                </motion.div>
              </div>

              {/* Bottom Cards Row */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                
                {/* Micro Metric Card 1 */}
                <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/3 border border-slate-200 dark:border-white/5 flex items-center gap-2.5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Conversion</p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">4.82%</p>
                  </div>
                </div>

                {/* Micro Metric Card 2 */}
                <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/3 border border-slate-200 dark:border-white/5 flex items-center gap-2.5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Client ROAS</p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">4.2x Avg</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Overlapping Glass widget: Active Campaign */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-12 glass p-4 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-3 shadow-lg shadow-black/15 w-[220px]"
            >
              <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
                <CheckCircle className="w-5.5 h-5.5 fill-brand-cyan/10" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Automation Active</p>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">WhatsApp Qualification</p>
              </div>
            </motion.div>

            {/* Overlapping Glass widget: Lead Qualified */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -top-6 -right-10 glass p-4 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-3 shadow-lg shadow-black/15 w-[200px]"
            >
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 bg-brand-purple flex items-center justify-center text-[9px] font-bold text-white">RK</div>
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 bg-brand-cyan flex items-center justify-center text-[9px] font-bold text-white">NS</div>
                <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 bg-slate-500 flex items-center justify-center text-[9px] font-bold text-white">+5</div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Recent Leads</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="flex text-amber-400">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                    <Star className="w-2.5 h-2.5 fill-current" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">Qualified</span>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
