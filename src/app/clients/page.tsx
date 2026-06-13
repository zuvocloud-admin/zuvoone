'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import { 
  Building2, 
  TrendingUp, 
  Quote, 
  Star, 
  ArrowLeft,
  Search,
  Filter
} from 'lucide-react';

interface ClientCase {
  name: string;
  category: 'E-commerce' | 'B2B SaaS' | 'Healthcare' | 'Professional Services' | 'Fintech';
  result: string;
  metricLabel: string;
  logoText: string;
  logoBg: string;
  description: string;
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export default function ClientsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'E-commerce', 'B2B SaaS', 'Healthcare', 'Professional Services', 'Fintech'];

  const clients: ClientCase[] = [
    {
      name: 'Apex Logistics',
      category: 'B2B SaaS',
      result: '+220%',
      metricLabel: 'Qualified inbound inquiries',
      logoText: 'AL',
      logoBg: 'from-violet-600 to-indigo-600',
      description: 'A global shipping SaaS provider looking to automate outbound outreach and scale digital discovery channels.',
      testimonial: {
        quote: "ZuvoOne automated our outbound lead generation within 90 days. We spent years testing email sequences, but their AI lead bots delivered qualified sales calls directly into our calendar.",
        author: "Marcus Vance",
        role: "VP of Business Development, Apex"
      }
    },
    {
      name: 'Velo E-Commerce',
      category: 'E-commerce',
      result: '4.5X ROAS',
      metricLabel: 'Average Return on Ad Spend',
      logoText: 'VE',
      logoBg: 'from-cyan-500 to-blue-600',
      description: 'A premium apparel brand looking to reduce customer acquisition costs while scaling ad budgets.',
      testimonial: {
        quote: "Our Meta ad spend became a massive revenue machine thanks to their rigorous creative testing. Our acquisition cost dropped by 35% in our first two months.",
        author: "Sarah Jenkins",
        role: "Co-Founder, Velo Activewear"
      }
    },
    {
      name: 'CarePulse Health',
      category: 'Healthcare',
      result: '420+ Monthly',
      metricLabel: 'Patient bookings automated',
      logoText: 'CP',
      logoBg: 'from-emerald-500 to-teal-600',
      description: 'A multi-clinic dental network seeking to capture search traffic and streamline appointment bookings.',
      testimonial: {
        quote: "The WhatsApp automation bot qualifies incoming patient requests while our reception staff sleeps. We've seen a massive reduction in manual follow-ups.",
        author: "Dr. Amanda Reis",
        role: "Operations Director, CarePulse"
      }
    },
    {
      name: 'Summit Legal Group',
      category: 'Professional Services',
      result: '1st Page',
      metricLabel: 'Google organic rankings secured',
      logoText: 'SL',
      logoBg: 'from-rose-500 to-orange-500',
      description: 'A regional corporate law firm looking to outrank aggressive competitors in local search results.',
      testimonial: {
        quote: "Expert local SEO optimization put us at the top of Google search for corporate queries. Our organic consultation requests have doubled month-over-month.",
        author: "David Stern, Esq.",
        role: "Managing Partner, Summit Legal"
      }
    },
    {
      name: 'Nova Finance',
      category: 'Fintech',
      result: '3.2X Users',
      metricLabel: 'App signups scale in 4 months',
      logoText: 'NF',
      logoBg: 'from-pink-500 to-rose-600',
      description: 'A micro-investing application scaling organic acquisition via high-value financial educational content.',
      testimonial: {
        quote: "Their content campaigns and case study funnels captured high-intent signups consistently. The organic compounding has decreased our dependence on paid advertisements.",
        author: "Rahul Mehta",
        role: "Chief Marketing Officer, Nova App"
      }
    },
    {
      name: 'GreenLeaf Organic',
      category: 'E-commerce',
      result: '350K+',
      metricLabel: 'Unique brand impressions',
      logoText: 'GL',
      logoBg: 'from-teal-500 to-green-600',
      description: 'An organic grocery delivery startup needing fresh visual identity and direct-response paid social ads.',
      testimonial: {
        quote: "ZuvoOne designed a stunning brand identity and translated it into direct-response creatives that immediately connected with our eco-conscious buyers.",
        author: "Elena Petrova",
        role: "Creative Director, GreenLeaf"
      }
    }
  ];

  // Filtering Logic
  const filteredClients = clients.filter(client => {
    const matchesCategory = selectedCategory === 'All' || client.category === selectedCategory;
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          client.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24 relative overflow-hidden bg-grid-pattern">
        {/* Background ambient glows */}
        <div className="glow-spotlight -top-20 left-10" />
        <div className="glow-spotlight-cyan bottom-10 right-10" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header Row */}
          <div className="flex flex-col items-start gap-4 mb-16">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-purple dark:text-brand-cyan hover:underline group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
              Our Clients & Partnerships
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Discover the organizations, brands, and startups we help scale using digital marketing campaigns, direct-response advertising, and advanced AI automations.
            </p>
          </div>

          {/* Interactive Filters & Search Controls */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch md:items-center mb-12 border-b border-slate-200 dark:border-white/5 pb-8">
            
            {/* Search Input */}
            <div className="relative max-w-sm w-full">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search clients or descriptions..."
                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-2xl py-2.5 pl-11 pr-4 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-brand-purple dark:focus:ring-brand-cyan dark:focus:border-brand-cyan"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase flex items-center gap-1.5 mr-2">
                <Filter className="w-4 h-4" />
                Filter by:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-brand-purple to-brand-cyan text-white shadow'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Grid Layout of Client Cards */}
          <motion.div 
            layout
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredClients.map((client) => (
                <motion.div
                  key={client.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="h-full flex"
                >
                  <Card
                    hoverGlow
                    className="w-full flex flex-col justify-between p-8 sm:p-10 border border-slate-200 dark:border-white/5 shadow-md relative overflow-hidden h-full"
                  >
                    <div>
                      {/* Logo and Tag Header */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3.5">
                          {/* Logo Emblem */}
                          <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${client.logoBg} text-white font-sans font-bold flex items-center justify-center shadow-md`}>
                            {client.logoText}
                          </div>
                          <div>
                            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                              {client.name}
                            </h3>
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                              {client.category}
                            </span>
                          </div>
                        </div>

                        {/* Rating stars */}
                        <div className="flex gap-0.5 text-amber-400">
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                        </div>
                      </div>

                      {/* Brief description */}
                      <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
                        {client.description}
                      </p>

                      {/* Results block */}
                      <div className="inline-flex items-center gap-3.5 px-4.5 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 mb-8">
                        <TrendingUp className="w-5 h-5 shrink-0" />
                        <div>
                          <p className="text-sm font-black tracking-tight leading-none">{client.result}</p>
                          <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 leading-none">{client.metricLabel}</p>
                        </div>
                      </div>

                      {/* Testimonial Quote */}
                      <div className="relative rounded-2xl bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-white/5 p-6 sm:p-8 relative">
                        <Quote className="absolute top-4 right-4 w-12 h-12 text-brand-purple/5 dark:text-brand-cyan/5" />
                        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 italic leading-relaxed mb-4 relative z-10">
                          &ldquo;{client.testimonial.quote}&rdquo;
                        </p>
                        <div className="border-t border-slate-200 dark:border-white/5 pt-3 flex flex-col">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {client.testimonial.author}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase mt-0.5">
                            {client.testimonial.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty search results message */}
          {filteredClients.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 flex flex-col items-center justify-center glass rounded-3xl border border-slate-200 dark:border-white/5"
            >
              <Building2 className="w-12 h-12 text-slate-400 mb-4" />
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">No Clients Found</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Try searching for another name or selecting a different category.
              </p>
            </motion.div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
