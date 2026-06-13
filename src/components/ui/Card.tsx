'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  hoverGlow?: boolean;
  isAnimated?: boolean;
}

export function Card({
  className,
  children,
  hoverGlow = false,
  isAnimated = true,
  ...props
}: CardProps) {
  if (isAnimated) {
    return (
      <motion.div
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ type: 'spring' as const, stiffness: 300, damping: 20 }}
        className={cn(
          'glass rounded-3xl p-6 sm:p-8 flex flex-col relative overflow-hidden transition-all duration-300 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-black/20',
          hoverGlow && 'hover:border-brand-purple/40 dark:hover:border-brand-cyan/30 hover:shadow-xl hover:shadow-brand-purple/5 dark:hover:shadow-brand-cyan/10',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  // Clone props and delete motion-specific properties to prevent React DOM warnings and ESLint unused-vars warnings
  const staticProps = { ...props } as Record<string, unknown>;
  delete staticProps.whileHover;
  delete staticProps.whileTap;
  delete staticProps.transition;
  delete staticProps.variants;
  delete staticProps.initial;
  delete staticProps.exit;
  delete staticProps.viewport;

  return (
    <div
      className={cn(
        'glass rounded-3xl p-6 sm:p-8 flex flex-col relative overflow-hidden transition-all duration-300 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-black/20',
        hoverGlow && 'hover:border-brand-purple/40 dark:hover:border-brand-cyan/30 hover:shadow-xl hover:shadow-brand-purple/5 dark:hover:shadow-brand-cyan/10',
        className
      )}
      {...staticProps}
    >
      {children}
    </div>
  );
}
