'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { 
  Search, 
  Share2, 
  Target, 
  FileText, 
  Code, 
  Mail, 
  Compass, 
  Palette, 
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

interface ServiceItem {
  title: string;
  icon: React.ReactNode;
  platforms?: string[];
  subservices: string[];
  colorClass: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      title: 'Search Engine Optimization (SEO)',
      icon: <Search className="w-6 h-6" />,
      subservices: [
        'Keyword Research',
        'On-Page SEO',
        'Technical SEO',
        'Local SEO',
        'Link Building',
        'SEO Audits',
        'Content Optimization'
      ],
      colorClass: 'text-brand-purple bg-brand-purple/10',
    },
    {
      title: 'Social Media Marketing',
      icon: <Share2 className="w-6 h-6" />,
      platforms: ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'X (Twitter)'],
      subservices: [
        'Content Creation',
        'Post Scheduling',
        'Community Management',
        'Growth Campaigns'
      ],
      colorClass: 'text-brand-blue bg-brand-blue/10',
    },
    {
      title: 'Paid Advertising',
      icon: <Target className="w-6 h-6" />,
      platforms: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'YouTube Ads'],
      subservices: [
        'Campaign Setup',
        'Audience Targeting',
        'Conversion Tracking',
        'ROI Optimization'
      ],
      colorClass: 'text-brand-cyan bg-brand-cyan/10',
    },
    {
      title: 'Content Marketing',
      icon: <FileText className="w-6 h-6" />,
      subservices: [
        'Blog Writing',
        'Website Content',
        'Landing Pages',
        'Case Studies',
        'Newsletters',
        'Whitepapers'
      ],
      colorClass: 'text-brand-pink bg-brand-pink/10',
    },
    {
      title: 'Website Design & Dev',
      icon: <Code className="w-6 h-6" />,
      subservices: [
        'Business Websites',
        'Landing Pages',
        'E-commerce Stores',
        'Website Optimization',
        'Conversion-Focused Design'
      ],
      colorClass: 'text-brand-emerald bg-brand-emerald/10',
    },
    {
      title: 'Email Marketing',
      icon: <Mail className="w-6 h-6" />,
      subservices: [
        'Email Campaigns',
        'Marketing Automation',
        'CRM Integration',
        'Newsletter Management'
      ],
      colorClass: 'text-amber-500 bg-amber-500/10',
    },
    {
      title: 'Lead Generation',
      icon: <Compass className="w-6 h-6" />,
      subservices: [
        'Funnels',
        'Lead Magnets',
        'Landing Pages',
        'Appointment Booking Systems'
      ],
      colorClass: 'text-rose-500 bg-rose-500/10',
    },
    {
      title: 'Branding & Creative Services',
      icon: <Palette className="w-6 h-6" />,
      subservices: [
        'Logo Design',
        'Brand Identity',
        'Social Media Creatives',
        'Marketing Materials'
      ],
      colorClass: 'text-teal-500 bg-teal-500/10',
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
      {/* Background radial glow */}
      <div className="glow-spotlight bottom-10 -left-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3"
          >
            Our Core Offerings
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5"
          >
            Scale Your Brand with Our Services
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400"
          >
            We combine data-driven strategies, premium creatives, and high-conversion engineering to grow your business online.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              hoverGlow
              className="flex flex-col h-full hover:border-slate-300 dark:hover:border-white/10 group cursor-pointer"
            >
              {/* Card Header: Icon & Platforms badge if any */}
              <div className="flex items-start justify-between mb-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${service.colorClass}`}>
                  {service.icon}
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-400 group-hover:text-brand-purple dark:group-hover:text-brand-cyan group-hover:bg-slate-100 dark:group-hover:bg-white/5 transition-all duration-300">
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </div>
              </div>

              {/* Service Title */}
              <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-3 leading-snug group-hover:text-brand-purple dark:group-hover:text-brand-cyan transition-colors">
                {service.title}
              </h4>

              {/* Platforms Supported Badges (SMM/Ads) */}
              {service.platforms && (
                <div className="flex flex-wrap gap-1 mb-4 opacity-80">
                  {service.platforms.map((plat) => (
                    <span 
                      key={plat} 
                      className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                    >
                      {plat}
                    </span>
                  ))}
                </div>
              )}

              {/* Bullet Sub-services list */}
              <ul className="flex-1 space-y-2.5 mt-2">
                {service.subservices.map((sub, sidx) => (
                  <li key={sidx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-tight">{sub}</span>
                  </li>
                ))}
              </ul>

            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
