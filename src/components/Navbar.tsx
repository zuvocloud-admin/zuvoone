'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowRight, Zap } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import { Button } from './ui/Button';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'AI Solutions', href: '/#ai-solutions' },
    { name: 'Why Us', href: '/#why-us' },
    { name: 'Clients', href: '/clients' },
    { name: 'Case Studies', href: '/#case-studies' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'Process', href: '/#process' },
    { name: 'FAQ', href: '/#faq' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-4 glass border-b border-slate-200/50 dark:border-white/5 shadow-md shadow-slate-100/10 dark:shadow-black/20'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 font-sans font-bold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white group">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-cyan text-white shadow-md shadow-brand-purple/20 group-hover:scale-105 transition-transform duration-300">
              <Zap className="w-5.5 h-5.5 fill-white/20" />
            </span>
            <span className="bg-gradient-to-r from-slate-900 via-brand-purple to-brand-cyan bg-clip-text text-transparent dark:from-white dark:via-slate-200 dark:to-brand-cyan">
              Zuvo<span className="font-extrabold text-brand-purple dark:text-brand-cyan">One</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-purple dark:text-slate-300 dark:hover:text-brand-cyan transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA & Theme Controls */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center glass border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-950" />}
            </motion.button>

            <Link href="/#contact">
              <Button variant="primary" size="sm" className="flex items-center gap-1.5 group">
                Free Marketing Audit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Mobile Actions (Menu & Theme) */}
          <div className="flex items-center gap-3 lg:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center glass border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-950" />}
            </motion.button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-800 dark:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-b border-slate-200 dark:border-white/5 py-8 px-6 flex flex-col gap-6 lg:hidden shadow-xl"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-700 dark:text-slate-200 hover:text-brand-purple dark:hover:text-brand-cyan transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <hr className="border-slate-200 dark:border-white/10" />
            <Link href="/#contact" onClick={() => setIsOpen(false)} className="w-full">
              <Button variant="primary" size="md" className="w-full flex items-center justify-center gap-2 group">
                Free Marketing Audit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
