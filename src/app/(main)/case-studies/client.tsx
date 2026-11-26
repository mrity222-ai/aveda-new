'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioProjects, CaseStudyProject } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import HeroBackground from '@/components/common/hero-background';
import ScrollReveal from '@/components/common/scroll-reveal';
import {
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Sparkles,
  MapPin,
  Building2,
  MoveRight,
  Layers,
  Sun,
  Utensils,
  TrendingUp,
  Cpu,
} from 'lucide-react';

const categories = [
  'All Work',
  'Solar & Clean Energy',
  'Food & Restaurant',
  'Fintech & Media',
  'SaaS & AI Platforms',
];

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

export default function CaseStudiesClient() {
  const [activeCategory, setActiveCategory] = useState('All Work');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Work') return portfolioProjects;
    if (activeCategory === 'Solar & Clean Energy') {
      return portfolioProjects.filter(
        (p) => p.category === 'Solar EPC' || p.tags.some((t) => t.toLowerCase().includes('solar'))
      );
    }
    if (activeCategory === 'Food & Restaurant') {
      return portfolioProjects.filter(
        (p) => p.category === 'Food & Hospitality' || p.tags.some((t) => t.toLowerCase().includes('restaurant'))
      );
    }
    if (activeCategory === 'Fintech & Media') {
      return portfolioProjects.filter(
        (p) => p.category === 'Finance & Media' || p.tags.some((t) => t.toLowerCase().includes('stock'))
      );
    }
    if (activeCategory === 'SaaS & AI Platforms') {
      return portfolioProjects.filter(
        (p) => p.category === 'SaaS & AI Tools' || p.tags.some((t) => t.toLowerCase().includes('saas'))
      );
    }
    return portfolioProjects;
  }, [activeCategory]);

  return (
    <div className="bg-[#f8fafc] text-slate-900 font-inter antialiased min-h-screen relative overflow-x-hidden">
      
      {/* -------------------- 1. HERO SECTION -------------------- */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-[#050505] text-white border-b border-slate-800/80 overflow-hidden">
        <HeroBackground />
        <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/30 px-4 py-1.5 text-xs font-semibold text-red-300 shadow-sm mb-6">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>Proven Work & Live Deliverables</span>
          </div>

          <h1 className="font-soehne text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            Real Projects. Verified Results.
          </h1>

          <p className="font-inter text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Explore how solar companies, restaurants, financial media, and local businesses grow with websites, WhatsApp automation, and custom software engineered by Aveda Technologies.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3 text-xs sm:text-sm text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 6 Verified Live Websites
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 3 Proprietary SaaS Solutions
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Client Code Ownership
            </span>
          </div>
        </div>
      </section>

      {/* -------------------- 2. CATEGORY FILTER TABS -------------------- */}
      <section className="py-8 bg-white border-b border-slate-200 sticky top-16 z-20 backdrop-blur-md bg-white/95">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200',
                  activeCategory === cat
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/25 scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 3. CASE STUDIES GRID -------------------- */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project: CaseStudyProject, index: number) => (
              <div
                key={project.slug}
                className="group rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-xl hover:border-red-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image & Header */}
                <div>
                  <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-950">
                    <Image
                      src={project.image.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <Badge className="bg-slate-900/90 text-white border border-slate-700 backdrop-blur-md text-xs font-semibold">
                        {project.category}
                      </Badge>
                      {project.resultBadge && (
                        <Badge className="bg-emerald-600 text-white border-0 text-[11px] font-bold shadow-sm">
                          {project.resultBadge}
                        </Badge>
                      )}
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-soehne text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-sm">
                        {project.title}
                      </h3>
                      {project.location && (
                        <p className="flex items-center gap-1 text-xs text-slate-300 mt-1 font-inter">
                          <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          <span>{project.location}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-5">
                    {/* The Challenge */}
                    {project.challenge && (
                      <div className="rounded-xl bg-amber-50/70 border border-amber-200/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider mb-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>The Challenge</span>
                        </div>
                        <p className="font-inter text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>
                    )}

                    {/* What We Engineered */}
                    {project.solution && (
                      <div className="rounded-xl bg-blue-50/70 border border-blue-200/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider mb-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span>What We Engineered</span>
                        </div>
                        <p className="font-inter text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    )}

                    {/* Key Features Built */}
                    {project.features && project.features.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                          Key Features Built
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-800 border border-slate-200/70"
                            >
                              <CheckCircle2 className="w-3 h-3 text-red-600 shrink-0" />
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Measurable Outcome */}
                    {project.result && (
                      <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>Measurable Outcome</span>
                        </div>
                        <p className="font-inter text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                          {project.result}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="px-6 py-4 sm:px-7 bg-slate-50/80 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  {project.isExternal && project.websiteUrl.startsWith('http') ? (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={project.websiteUrl}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-900 hover:text-red-600 transition-colors"
                    >
                      <span>Explore Platform</span>
                      <MoveRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <Button asChild size="sm" variant="outline" className="text-xs h-9 font-semibold border-slate-300 hover:bg-slate-100">
                    <Link href={`/contact?service=Build-Like-${project.slug}`}>
                      Build Similar <ArrowRight className="ml-1 w-3 h-3" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 4. FINAL CALL-TO-ACTION -------------------- */}
      <section className="py-16 md:py-24 bg-[#050505] text-white relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <Badge variant="outline" className="mb-6 border-red-500/30 text-red-400 bg-red-950/20">
            Launch Your Project
          </Badge>
          <h2 className="font-soehne text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
            Ready to launch a website that brings real business?
          </h2>
          <p className="font-inter text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Tell us about your industry and business goals. We will provide a free website audit, technical scope, and transparent written quote within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-13 px-8 text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105"
            >
              <Link href="/contact?service=CaseStudies-Free-Audit">
                Get Free Website Audit <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 px-8 text-sm font-bold border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full transition-all"
            >
              <a
                href="https://wa.me/919532758070?text=Hello%20Aveda%20Technologies,%20I%20reviewed%20your%20case%20studies%20and%20want%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
