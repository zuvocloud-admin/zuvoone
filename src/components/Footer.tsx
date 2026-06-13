'use client';

import React from 'react';
import { Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesLinks = [
    { name: 'SEO Audits & Strategy', href: '#services' },
    { name: 'Social Media Growth', href: '#services' },
    { name: 'Paid Ads Management', href: '#services' },
    { name: 'Content Marketing', href: '#services' },
    { name: 'Website Design & Dev', href: '#services' },
    { name: 'Email Campaigns & CRM', href: '#services' },
  ];

  const aiSolutionsLinks = [
    { name: 'AI WhatsApp Automation', href: '#ai-solutions' },
    { name: 'Lead Qualification Bots', href: '#ai-solutions' },
    { name: 'Marketing Dashboards', href: '#ai-solutions' },
    { name: 'Custom CRM Integrations', href: '#ai-solutions' },
  ];

  const companyLinks = [
    { name: 'About ZuvoOne', href: '#why-us' },
    { name: 'Our Success Results', href: '#case-studies' },
    { name: 'Pricing Packages', href: '#pricing' },
    { name: 'Our Workflow Process', href: '#process' },
    { name: 'Frequently Asked FAQs', href: '#faq' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Columns Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 font-sans font-bold text-xl sm:text-2xl tracking-tight text-white group">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan text-white shadow-md shadow-brand-purple/20">
                <Zap className="w-5 h-5 fill-white/20" />
              </span>
              <span>
                Zuvo<span className="font-extrabold text-brand-cyan">One</span>
              </span>
            </a>

            {/* Tagline / Business Focus */}
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Helping Small and Medium Businesses grow through Digital Marketing, AI Automation, Lead Generation, Branding, and Custom Software Solutions.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3.5">
              {/* Instagram */}
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-brand-purple hover:text-white flex items-center justify-center transition-colors text-slate-400" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-brand-purple hover:text-white flex items-center justify-center transition-colors text-slate-400" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-brand-purple hover:text-white flex items-center justify-center transition-colors text-slate-400" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-brand-purple hover:text-white flex items-center justify-center transition-colors text-slate-400" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
                  <polygon points="10 15 15 12 10 9 10 15"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-brand-purple hover:text-white flex items-center justify-center transition-colors text-slate-400" aria-label="Twitter X">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2.5 flex flex-col gap-4">
            <h5 className="font-sans font-bold text-white text-sm tracking-wider uppercase">Services</h5>
            <ul className="space-y-2.5">
              {servicesLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-sm hover:text-brand-cyan transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: AI Solutions */}
          <div className="lg:col-span-2.5 flex flex-col gap-4">
            <h5 className="font-sans font-bold text-white text-sm tracking-wider uppercase">AI Solutions</h5>
            <ul className="space-y-2.5">
              {aiSolutionsLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-sm hover:text-brand-cyan transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h5 className="font-sans font-bold text-white text-sm tracking-wider uppercase">Company</h5>
            <ul className="space-y-2.5">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-sm hover:text-brand-cyan transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs sm:text-sm text-slate-500 font-medium">
          <p>© {currentYear} ZuvoOne. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
