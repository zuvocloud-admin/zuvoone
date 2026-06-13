'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { BarChart, Users, Award, ShieldCheck } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      value: '500+',
      label: 'Campaigns Managed',
      desc: 'High-performing ad campaigns',
      icon: <BarChart className="w-6 h-6 text-brand-purple" />,
    },
    {
      value: '100+',
      label: 'Businesses Served',
      desc: 'Startups & global enterprises',
      icon: <Users className="w-6 h-6 text-brand-blue" />,
    },
    {
      value: '300%',
      label: 'Average Growth',
      desc: 'Revenue increase across clients',
      icon: <Award className="w-6 h-6 text-brand-cyan" />,
    },
    {
      value: '95%',
      label: 'Client Retention Rate',
      desc: 'Long-term client partnerships',
      icon: <ShieldCheck className="w-6 h-6 text-brand-emerald" />,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-16 relative bg-slate-50/50 dark:bg-slate-900/10 border-y border-slate-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex items-start gap-4 p-4 hover:bg-slate-100/30 dark:hover:bg-white/2 rounded-2xl transition-colors duration-300"
            >
              {/* Icon Ring */}
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 shadow-sm flex items-center justify-center border border-slate-200 dark:border-white/5 shrink-0">
                {stat.icon}
              </div>

              {/* Text */}
              <div className="flex flex-col">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none mb-1.5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight leading-tight">
                  {stat.label}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {stat.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
