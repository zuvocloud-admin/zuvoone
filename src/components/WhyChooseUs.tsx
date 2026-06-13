'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Database, Zap, Eye, Users, FileCheck, CircleDollarSign } from 'lucide-react';

interface FeatureCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
  glowColor: string;
}

export default function WhyChooseUs() {
  const features: FeatureCard[] = [
    {
      title: 'Data-Driven Marketing',
      desc: 'We replace guesswork with analytics. Every campaign is backed by cold hard data, tracking user behaviors, and industry benchmarks.',
      icon: <Database className="w-6 h-6 text-brand-purple" />,
      glowColor: 'group-hover:border-brand-purple/40',
    },
    {
      title: 'AI-Powered Automation',
      desc: 'We integrate advanced artificial intelligence to handle lead acquisition, instant replies, and data syncs, making your operations 10x faster.',
      icon: <Zap className="w-6 h-6 text-brand-cyan" />,
      glowColor: 'group-hover:border-brand-cyan/40',
    },
    {
      title: 'Transparent Reporting',
      desc: 'No hidden metrics or vanity numbers. You get absolute clarity on budget spend, lead costs, and net revenue through your live dashboard.',
      icon: <Eye className="w-6 h-6 text-brand-blue" />,
      glowColor: 'group-hover:border-brand-blue/40',
    },
    {
      title: 'Dedicated Growth Team',
      desc: 'Get an active squad of experts (SEO specialists, media buyers, copywriters, and developers) working in unison to scale your brand.',
      icon: <Users className="w-6 h-6 text-brand-emerald" />,
      glowColor: 'group-hover:border-brand-emerald/40',
    },
    {
      title: 'Proven Strategies',
      desc: 'We execute battle-tested marketing playbooks configured specifically to attract high-intent buyers in your specific target niche.',
      icon: <FileCheck className="w-6 h-6 text-brand-pink" />,
      glowColor: 'group-hover:border-brand-pink/40',
    },
    {
      title: 'ROI Focused Campaigns',
      desc: 'We focus on the metrics that actually impact your bottom line—leads, conversions, and customer lifetime value, rather than just clicks.',
      icon: <CircleDollarSign className="w-6 h-6 text-amber-500" />,
      glowColor: 'group-hover:border-amber-500/40',
    },
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-slate-50/30 dark:bg-slate-900/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3"
          >
            The ZuvoOne Edge
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5"
          >
            Why Smart Businesses Choose Us
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400"
          >
            We merge premium marketing creative, modern AI technology, and direct-response strategy to engineer consistent commercial growth.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group h-full"
            >
              <Card
                hoverGlow
                className={`flex flex-col h-full items-start transition-all duration-300 border border-slate-200 dark:border-white/5 ${feat.glowColor}`}
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center shadow-sm mb-6 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  {feat.icon}
                </div>

                {/* Title */}
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
                  {feat.title}
                </h4>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
