'use client';

import React, { useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'fade';
  delay?: number; // delay in ms
  duration?: number; // duration in ms
  threshold?: number;
  once?: boolean;
}

const variantMap: Record<string, Variants> = {
  'fade-up': {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-down': {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-left': {
    hidden: { opacity: 0, x: 36 },
    visible: { opacity: 1, x: 0 },
  },
  'fade-right': {
    hidden: { opacity: 0, x: -36 },
    visible: { opacity: 1, x: 0 },
  },
  'zoom-in': {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export default function ScrollReveal({
  children,
  className,
  variant = 'fade-up',
  delay = 0,
  duration = 650,
  threshold = 0.1,
  once = true,
}: ScrollRevealProps) {
  const selectedVariants = variantMap[variant] || variantMap['fade-up'];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={selectedVariants}
      transition={{
        duration: duration / 1000,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1], // Apple & Stripe standard smooth cubic bezier
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Global Scroll Observer component to automatically animate elements with `data-scroll-reveal`
 * or `.scroll-reveal` class across the site on scroll and page navigation.
 */
export function GlobalScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const timer = setTimeout(() => {
      const handleObserver = (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      };

      observer = new IntersectionObserver(handleObserver, {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px',
      });

      const elements = document.querySelectorAll(
        '[data-scroll-reveal], .reveal-on-scroll, .scroll-reveal'
      );
      
      elements.forEach((el) => {
        observer?.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}
