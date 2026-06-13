'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { SearchCode, BarChartHorizontal, Rocket, Gauge } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export default function Process() {
  const steps: ProcessStep[] = [
    {
      step: '01',
      title: 'Business Analysis',
      desc: 'We deep-dive into your business model, audit your existing traffic, assess competitor ads, and understand your ideal buyer personas.',
      icon: <SearchCode className="w-6 h-6 text-brand-purple" />,
    },
    {
      step: '02',
      title: 'Strategy Planning',
      desc: 'Our team crafts a custom growth roadmap, outlining exact funnels, copy angles, target keywords, ad budgets, and automated pipelines.',
      icon: <BarChartHorizontal className="w-6 h-6 text-brand-blue" />,
    },
    {
      step: '03',
      title: 'Campaign Execution',
      desc: 'We build the websites, launch the Google/Meta campaigns, connect the database webhooks, and deploy the AI WhatsApp qualifiers.',
      icon: <Rocket className="w-6 h-6 text-brand-cyan" />,
    },
    {
      step: '04',
      title: 'Optimization & Scaling',
      desc: 'Using live dashboard metrics, we continuously split-test ad creatives, adjust keywords bidding, clean conversion blocks, and scale budget.',
      icon: <Gauge className="w-6 h-6 text-brand-emerald" />,
    },
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10 border-y border-slate-200 dark:border-white/5">
      {/* Background spotlights */}
      <div className="glow-spotlight top-1/4 -right-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3">
            Our Workflow
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Our 4-Step Growth Process
          </h3>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            A structured, transparent, and iterative approach engineered to minimize waste and maximize customer acquisition efficiency.
          </p>
        </div>

        {/* Steps Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector timeline line (visible on desktop) */}
          <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-brand-purple via-brand-cyan to-brand-emerald opacity-20 -z-10" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="h-full flex"
            >
              <Card
                hoverGlow
                className="flex flex-col items-start h-full p-8 border border-slate-200 dark:border-white/5 relative group w-full"
              >
                {/* Header Row: Step Number & Icon */}
                <div className="w-full flex items-center justify-between mb-8">
                  <span className="text-4xl font-extrabold bg-gradient-to-tr from-slate-200 to-slate-400 dark:from-white/10 dark:to-white/2 bg-clip-text text-transparent group-hover:from-brand-purple group-hover:to-brand-cyan transition-all duration-300 font-sans">
                    {step.step}
                  </span>
                  
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center shadow-sm shrink-0">
                    {step.icon}
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                  {step.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>

              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
