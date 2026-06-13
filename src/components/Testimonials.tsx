'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { Card } from './ui/Card';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
  rating: number;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      quote: "ZuvoOne helped us generate more leads in three months than we had in the previous year. Their strategy is incredibly precise.",
      author: "Rajesh Kumar",
      role: "Business Owner",
      initials: "RK",
      rating: 5,
    },
    {
      quote: "The AI chatbot and automation system transformed our customer acquisition process. Conversions went up, and manual support dropped.",
      author: "Neha Sharma",
      role: "Founder",
      initials: "NS",
      rating: 5,
    },
    {
      quote: "Highly professional team with excellent marketing expertise and transparent reporting. They are a core growth partner for us.",
      author: "Vikram Singh",
      role: "CEO",
      initials: "VS",
      rating: 5,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play feature
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10 border-y border-slate-200 dark:border-white/5">
      {/* Background spotlights */}
      <div className="glow-spotlight top-1/2 -left-20" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-brand-purple dark:text-brand-cyan uppercase mb-3">
            Client Success
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved by Growing Businesses
          </h3>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full"
            >
              <Card 
                isAnimated={false}
                className="w-full glass rounded-[32px] p-8 sm:p-12 border border-slate-200 dark:border-white/5 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Floating Quotation icon */}
                <Quote className="absolute top-8 right-8 w-24 h-24 text-brand-purple/5 dark:text-brand-cyan/5 -z-10" />

                {/* Rating */}
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-lg sm:text-xl md:text-2xl text-slate-700 dark:text-slate-200 font-medium italic leading-relaxed mb-8">
                  &ldquo;{testimonials[activeIndex].quote}&rdquo;
                </p>

                {/* Client Profile details */}
                <div className="flex items-center gap-4 border-t border-slate-200 dark:border-white/10 pt-6">
                  {/* Initials Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan text-white font-sans font-bold flex items-center justify-center text-sm shadow-md shadow-brand-purple/15 shrink-0">
                    {testimonials[activeIndex].initials}
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {testimonials[activeIndex].author}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>

              </Card>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-slate-200 dark:border-white/10 glass text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Previous Review"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          {/* Index Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex 
                    ? 'w-6 bg-brand-purple dark:bg-brand-cyan' 
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-slate-200 dark:border-white/10 glass text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Next Review"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
