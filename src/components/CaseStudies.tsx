'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { ArrowRight, TrendingUp, BarChart3, LineChart, Award } from 'lucide-react';

interface CaseStudy {
  title: string;
  clientType: string;
  result: string;
  statLabel: string;
  tags: string[];
  description: string;
  icon: React.ReactNode;
  chartColors: string[];
}

export default function CaseStudies() {
  const cases: CaseStudy[] = [
    {
      title: 'Local Business Growth',
      clientType: 'Home Service Provider',
      result: '250% Increase',
      statLabel: 'Leads generated in 6 months',
      tags: ['Local SEO', 'Paid Ads', 'Lead Funnels'],
      description: 'Optimized local search visibility and designed direct-response Google Ad funnels to skyrocket bookings.',
      icon: <LineChart className="w-5 h-5 text-brand-purple" />,
      chartColors: ['#7c3aed', '#2563eb'],
    },
    {
      title: 'E-commerce Brand Scale',
      clientType: 'Fashion & Apparel Retailer',
      result: '4X ROAS',
      statLabel: 'Return on Ad Spend via Paid Channels',
      tags: ['Google Ads', 'Meta Ads', 'Conversion Rate Opt.'],
      description: 'Structured high-converting Meta and Google Shopping campaigns, lowering CPA while scaling sales volume.',
      icon: <Award className="w-5 h-5 text-brand-cyan" />,
      chartColors: ['#06b6d4', '#10b981'],
    },
    {
      title: 'Service-Based Business Lead Gen',
      clientType: 'B2B Consultancy Firm',
      result: '300+ Qualified',
      statLabel: 'High-intent leads generated monthly',
      tags: ['Lead Magnets', 'LinkedIn Outbound', 'AI Chatbots'],
      description: 'Deployed AI automation bots and LinkedIn outreach systems to capture and qualify enterprise consultations.',
      icon: <BarChart3 className="w-5 h-5 text-brand-emerald" />,
      chartColors: ['#10b981', '#2563eb'],
    },
  ];

  return (
    <section id="case-studies" className="py-24 relative overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
      {/* Background spotlights */}
      <div className="glow-spotlight top-1/4 right-0" />
      <div className="glow-spotlight-cyan bottom-10 left-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3"
          >
            Proven Track Record
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5"
          >
            Real Results We Deliver
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400"
          >
            See how we help businesses generate more leads, increase advertising efficiency, and automate pipeline growth.
          </motion.p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="h-full flex"
            >
              <Card
                hoverGlow
                className="flex flex-col justify-between h-full hover:border-slate-300 dark:hover:border-white/10 overflow-hidden group w-full"
              >
                <div>
                  {/* Category & Title */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                      {study.clientType}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                      {study.icon}
                    </div>
                  </div>

                  <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-brand-purple dark:group-hover:text-brand-cyan transition-colors">
                    {study.title}
                  </h4>

                  <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                    {study.description}
                  </p>

                  {/* Results highlight box */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-white/3 dark:to-white/1 border border-slate-200/60 dark:border-white/5 mb-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500 mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>verified result</span>
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {study.result}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                      {study.statLabel}
                    </p>

                    {/* Miniature CSS chart graphic for premium feel */}
                    <div className="mt-4 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '85%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="h-full rounded-full bg-gradient-to-r"
                        style={{
                          backgroundImage: `linear-gradient(to right, ${study.chartColors[0]}, ${study.chartColors[1] || study.chartColors[0]})`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Tags & CTA */}
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <hr className="border-slate-200 dark:border-white/10 mb-4" />

                  <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 hover:text-brand-purple dark:text-slate-200 dark:hover:text-brand-cyan transition-colors group/link">
                    <span>Discuss Similar Growth</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>

              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
