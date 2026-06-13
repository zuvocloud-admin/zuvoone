'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, BarChart4, Terminal, ArrowRight, Sparkles, FileJson } from 'lucide-react';

interface AISolution {
  title: string;
  desc: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
  glowColor: string;
}

export default function AISolutions() {
  const solutions: AISolution[] = [
    {
      title: 'AI Marketing Automation',
      desc: 'Qualify and nurture leads 24/7 with zero human overhead using smart conversational flows.',
      icon: <Bot className="w-6 h-6 text-brand-purple" />,
      features: ['AI Chatbots', 'WhatsApp Automation', 'Lead Qualification Bots', 'Customer Support Automation'],
      color: 'from-brand-purple to-indigo-600',
      glowColor: 'rgba(124, 58, 237, 0.15)',
    },
    {
      title: 'AI Content Creation',
      desc: 'Scale your content production effortlessly while keeping your brand voice intact.',
      icon: <Cpu className="w-6 h-6 text-brand-cyan" />,
      features: ['Blog Generation', 'Social Media Content', 'Ad Copy Generation', 'SEO Content Automation'],
      color: 'from-brand-cyan to-blue-500',
      glowColor: 'rgba(6, 182, 212, 0.15)',
    },
    {
      title: 'Marketing Dashboards',
      desc: 'Track metrics, measure ROI, and visualize campaigns instantly with data intelligence.',
      icon: <BarChart4 className="w-6 h-6 text-brand-emerald" />,
      features: ['Analytics Dashboard', 'Campaign Tracking', 'ROI Monitoring', 'Lead Management'],
      color: 'from-brand-emerald to-teal-500',
      glowColor: 'rgba(16, 185, 129, 0.15)',
    },
    {
      title: 'Custom Business Apps',
      desc: 'Custom software engineered to automate your business operations and sales pipeline.',
      icon: <Terminal className="w-6 h-6 text-brand-pink" />,
      features: ['CRM Systems', 'Marketing Automation Platforms', 'Lead Management Software', 'Custom Business Tools'],
      color: 'from-brand-pink to-rose-500',
      glowColor: 'rgba(219, 39, 119, 0.15)',
    },
  ];

  return (
    <section id="ai-solutions" className="py-24 relative overflow-hidden bg-slate-900 text-white dark:bg-[#02050c]">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-purple/10 to-brand-cyan/10 rounded-full blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 text-xs font-semibold mb-4 uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-brand-cyan fill-brand-cyan/10" />
            <span>Next-Gen Innovation</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
          >
            AI-Powered Marketing Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-400 leading-relaxed"
          >
            Stay ahead of the competition. We build and deploy intelligent automation systems that optimize acquisition cost and 10x your operation speed.
          </motion.p>
        </div>

        {/* AI Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {solutions.map((sol, index) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Outer Card with customized gradient background and glowing shadow */}
              <div 
                className="group relative rounded-3xl p-[1px] h-full overflow-hidden transition-all duration-500 hover:shadow-2xl"
                style={{
                  boxShadow: `0 0 0px rgba(0, 0, 0, 0), 0 10px 40px -10px rgba(0, 0, 0, 0.5)`
                }}
              >
                {/* Border Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700 to-transparent group-hover:from-brand-purple group-hover:via-brand-cyan group-hover:to-brand-pink transition-all duration-700" />
                
                {/* Inner Content Box */}
                <div className="relative bg-[#0b0f19] rounded-[23px] p-6 sm:p-10 flex flex-col justify-between h-full z-10">
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                        {sol.icon}
                      </div>
                      <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Automation Ready</span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-4 group-hover:text-brand-cyan transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base mb-8 leading-relaxed">
                      {sol.desc}
                    </p>

                    {/* Feature Bullets (Styled Code Block look for premium feel) */}
                    <div className="rounded-2xl bg-[#070b13] border border-white/5 p-5 mb-8">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 mb-4 pb-2 border-b border-white/5">
                        <FileJson className="w-3.5 h-3.5" />
                        <span>capabilities.config.json</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {sol.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:text-white transition-colors duration-300 mt-auto group/btn">
                    <span>Discuss AI Implementation</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                  </a>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
