'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface PackagePlan {
  name: string;
  price: string;
  desc: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  glowClass?: string;
  borderClass?: string;
}

export default function Packages() {
  const plans: PackagePlan[] = [
    {
      name: 'Starter Package',
      price: '₹4,999',
      desc: 'Build your online foundation and attract local search interest.',
      features: [
        'Responsive Website Setup (Up to 5 Pages)',
        'Google Business Profile Setup & Optimization',
        'Basic On-Page SEO Configuration',
        'Social Media Profile Creation (3 Channels)',
        'Email Setup & Direct Contact Form Integrations',
        'Monthly Progress & Traffic Report'
      ],
      ctaText: 'Start Foundation Growth',
    },
    {
      name: 'Growth Package',
      price: '₹14,999',
      desc: 'Accelerate acquisition and optimize monthly revenue channels.',
      features: [
        'Advanced Keyword Research & On-Page SEO',
        'Social Media Management (12 Custom Posts/mo)',
        'Google & Meta Paid Ads Setup & Copywriting',
        'Direct Campaign Optimization & Budget Tracking',
        'Basic Lead Generation Funnel Architecture',
        'Monthly ROI & Campaign Reporting Sync',
        'Dedicated Growth Manager Email Access'
      ],
      popular: true,
      ctaText: 'Accelerate Campaign Growth',
      glowClass: 'shadow-2xl shadow-brand-purple/15 dark:shadow-brand-cyan/10 border-brand-purple dark:border-brand-cyan',
    },
    {
      name: 'Scale Package',
      price: '₹49,999',
      desc: 'Maximize conversion rates and automate workflows using AI intelligence.',
      features: [
        'Everything in the Growth Package',
        'AI WhatsApp & Site Chatbot Custom Integration',
        'Advanced Automated Lead Qualification Pipelines',
        'Interactive Live Lead Management Dashboard',
        'Full Email Marketing & CRM Integration Setup',
        'Custom Business Software & Operational Tools',
        'Bi-Weekly Strategy Audit & 24/7 Slack Support'
      ],
      ctaText: 'Scale Operational Yield',
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
      {/* Background spotlights */}
      <div className="glow-spotlight bottom-0 right-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3">
            Investment Plans
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Pricing Designed for Growth
          </h3>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Choose a plan that fits your business scale. No hidden fees, clear monthly deliverables, and direct focus on return on investment.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex"
            >
              <Card
                hoverGlow={!plan.popular} // Glow handled separately for popular card
                className={`w-full flex flex-col justify-between p-8 sm:p-10 relative overflow-hidden border ${
                  plan.popular 
                    ? 'border-brand-purple dark:border-brand-cyan ring-1 ring-brand-purple/30 dark:ring-brand-cyan/20 scale-[1.02] shadow-xl' 
                    : 'border-slate-200 dark:border-white/5 shadow-sm'
                }`}
              >
                
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 right-0">
                    <span className="inline-flex px-5 py-1.5 rounded-bl-3xl bg-gradient-to-r from-brand-purple to-brand-cyan text-white text-xs font-bold uppercase tracking-widest">
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name */}
                  <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                    {plan.name}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 mb-8 border-b border-slate-200 dark:border-white/10 pb-6">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      / month
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-auto pt-6">
                  <a href="#contact">
                    <Button
                      variant={plan.popular ? 'primary' : 'secondary'}
                      className="w-full flex items-center justify-center gap-2 group"
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </Button>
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
