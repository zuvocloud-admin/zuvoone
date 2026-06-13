'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { Card } from './ui/Card';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: "How does the Free Marketing Audit work?",
      answer: "When you request an audit, our growth team analyzes your website speed, on-page SEO keywords, organic rankings, active social media handles, and competitor Google/Meta ads. We compile our findings into a screen-recorded video and PDF report showing you exactly where you are losing leads and how to fix it—completely free of charge."
    },
    {
      question: "How long does it take to see results from SEO?",
      answer: "SEO is a long-term compounding strategy. While technical SEO corrections and local optimizations can show visibility changes within 30 to 60 days, competitive keywords and authority link building typically take 4 to 6 months to start ranking on the first page of Google and driving significant commercial organic traffic."
    },
    {
      question: "What is the difference between SEO and PPC (Paid Advertising)?",
      answer: "SEO (Search Engine Optimization) focuses on optimizing your digital footprint to rank organically in search engine results for free. PPC (Pay-Per-Click) refers to buying immediate ad placements (like Google Ads or Meta Ads) where you pay a fee each time a user clicks your link. SEO takes time but builds long-term free traffic, whereas PPC delivers instant traffic but stops when your budget runs out."
    },
    {
      question: "How do your AI marketing automation solutions work?",
      answer: "We design and code conversational AI agents (chatbots) and backend automation webhooks. For example, when a lead enters your landing page, an AI agent can instantly send a WhatsApp or SMS message to qualify their budget, request details, and book them directly into your calendar. We also build custom data synchronizations to update your sales pipeline automatically."
    },
    {
      question: "Which social media platforms should my business be on?",
      answer: "It depends entirely on where your target audience hangs out. B2B service agencies and consultancies get the highest ROI from LinkedIn and Twitter (X). E-commerce brands, fashion retailers, and local service providers (like clinics or remodelers) thrive on Instagram, Facebook, and YouTube due to visual appeal. We analyze your customer profile to select the channels that will drive revenue, not just likes."
    },
    {
      question: "Can you integrate marketing leads directly into my existing CRM?",
      answer: "Absolutely. We build custom API connections, Webhooks, and Zapier/Make automations to bridge your lead generation channels (Meta Ads, Google Ads, website contact forms) with any major CRM system (such as HubSpot, Salesforce, Zoho, ActiveCampaign, or GoHighLevel) to ensure your sales team gets notified instantly."
    },
    {
      question: "Do you require a long-term contract or monthly commitment?",
      answer: "No, we do not lock you into multi-year commitments. Our standard marketing agreements are on a month-to-month basis. We believe in earning your business every single month through transparent reporting, active optimizations, and tangible commercial growth."
    },
    {
      question: "What digital marketing services do you recommend for a new business?",
      answer: "For a new business, we recommend starting with our Starter Package: setting up a conversion-focused landing page, optimizing your Google Business Profile (crucial for local visibility), configuring base SEO tracking, and initiating targeted local search campaigns. This gets you initial customer traction quickly without massive budget risks."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-slate-50/20 dark:bg-slate-900/5">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3">
            Common Inquiries
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5">
            Frequently Asked Questions
          </h3>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Have questions about working with ZuvoOne? Find clear answers about our services, audits, timelines, and tools.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card
                  isAnimated={false}
                  className={`p-0 cursor-pointer overflow-hidden border transition-all duration-300 ${
                    isOpen 
                      ? 'border-brand-purple/40 dark:border-brand-cyan/40 bg-white dark:bg-slate-900/40 shadow-md shadow-brand-purple/5' 
                      : 'border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10'
                  }`}
                  onClick={() => toggleFAQ(idx)}
                >
                  {/* Question Header */}
                  <div className="flex items-center justify-between p-6 sm:p-7 select-none">
                    <div className="flex items-start gap-4">
                      <HelpCircle className={`w-5.5 h-5.5 mt-0.5 shrink-0 transition-colors duration-300 ${
                        isOpen ? 'text-brand-purple dark:text-brand-cyan' : 'text-slate-400'
                      }`} />
                      <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    
                    {/* Toggle Icon */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen 
                        ? 'bg-brand-purple dark:bg-brand-cyan text-white rotate-180' 
                        : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Collapsible Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-7 sm:px-7 sm:pb-8 ml-9.5 text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
