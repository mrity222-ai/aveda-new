'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import HeroBackground from '@/components/common/hero-background';
import ScrollReveal from '@/components/common/scroll-reveal';
import {
  Target,
  Rocket,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  MoveRight,
  Code2,
  Database,
  Cloud,
  Layers,
  Building2,
  Sun,
  Utensils,
  Home,
  Plane,
  HeartHandshake,
  Factory,
  GraduationCap,
  Stethoscope,
  IndianRupee,
  Clock,
  Zap,
  ArrowRight,
  FileText,
  Users,
  Search,
  MessageSquare,
  Bot,
  Calendar,
  CreditCard,
  MapPin,
  TrendingUp,
  HelpCircle,
  Check,
  Sparkles,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

export default function WebDevelopmentClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 1. Industries List (Pill strip)
  const industriesPillList = [
    'Solar',
    'EV & Clean Energy',
    'Restaurants',
    'Real Estate',
    'Clinics & Hospitals',
    'Schools & Coaching',
    'Finance & Content Portals',
    'Travel',
    'NGOs',
    'E-commerce',
    'Corporate',
  ];

  // 2. Why Choose Aveda Technologies
  const whyChoosePillars = [
    {
      icon: Target,
      title: 'Built to Bring Leads',
      description: 'Every site includes high-conversion lead forms, WhatsApp click-to-chat, and visitor tracking — not just a pretty design.',
    },
    {
      icon: Clock,
      title: 'Fast Launch (10–15 Days)',
      description: 'Most business websites go live within 10–15 working days after we receive your final content and media.',
    },
    {
      icon: Smartphone,
      title: 'Mobile & SEO Ready',
      description: 'Fully responsive for smartphones and tablets, speed-optimized code, and essential on-page technical SEO structured for ranking.',
    },
    {
      icon: CheckCircle2,
      title: 'Real Projects, Real Results',
      description: 'Live verified work across solar EPC, EV clean tech, online food ordering, finance news media, and SaaS platforms.',
    },
    {
      icon: IndianRupee,
      title: 'Clear & Transparent Pricing',
      description: 'Fixed scope, written milestone quotation, and milestone-based payments. Zero hidden fees or surprise invoices.',
    },
    {
      icon: Zap,
      title: 'Grow Anytime',
      description: 'Seamlessly add custom CRM, AI chatbots, WhatsApp automation flows, or AI calling agents whenever your business scales.',
    },
  ];

  // 3. One-Time Website Packages
  const websitePackages = [
    {
      id: 'basic',
      name: 'Basic',
      price: '₹15,000 – ₹30,000',
      period: 'One-time investment',
      badge: 'Local Business Ready',
      isPopular: false,
      tagline: 'For small shops, clinics and local businesses getting online.',
      includesHeading: 'Package Includes:',
      features: [
        '5–7 Page Website',
        'Mobile-Responsive Design',
        'Contact & Inquiry Form',
        'WhatsApp Click-to-Chat Button',
        'Google Maps Location Integration',
        'Basic On-Page SEO Setup',
        'Free SSL Certificate',
        '1 Round of Revisions',
      ],
      ctaText: 'Start with Basic',
      ctaHref: '/contact?service=Basic-Website-Package',
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '₹35,000 – ₹70,000',
      period: 'One-time investment',
      badge: '⭐ Most Popular',
      isPopular: true,
      tagline: 'For solar companies, coaching institutes, real estate and growing businesses that want leads.',
      includesHeading: 'Everything in Basic, plus:',
      features: [
        '10–15 Custom Pages',
        'Lead Capture Forms with Instant Email Alerts',
        'Custom Business Calculator (Solar savings, EMI or ROI)',
        'Dynamic Blog & Articles Module',
        'Google Analytics & Search Console Setup',
        'High-Speed Performance Optimization',
        'WhatsApp Automation (Basic Quick Trigger)',
        '2 Rounds of Revisions',
      ],
      ctaText: 'Choose Premium',
      ctaHref: '/contact?service=Premium-Website-Package',
    },
    {
      id: 'advanced',
      name: 'Advanced',
      price: '₹70,000 – ₹1,50,000',
      period: 'One-time investment',
      badge: 'E-Commerce & Orders',
      isPopular: false,
      tagline: 'For restaurants, online stores and portals that take orders or payments.',
      includesHeading: 'Everything in Premium, plus:',
      features: [
        'Online Ordering or E-Commerce Store',
        'Payment Gateway Integration (UPI, Cards, Net Banking)',
        'Admin Panel to Manage Products, Orders & Content',
        'Customer Login & Live Order Tracking',
        'CRM or Lead Management System Integration',
        'Advanced Technical & Schema SEO Setup',
        '3 Rounds of Revisions',
      ],
      ctaText: 'Go Advanced',
      ctaHref: '/contact?service=Advanced-Website-Package',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '₹1,50,000 – ₹5,00,000+',
      period: 'Custom Quote',
      badge: 'Custom Platforms',
      isPopular: false,
      tagline: 'For larger businesses, portals and platforms with unique requirements.',
      includesHeading: 'Everything in Advanced, plus:',
      features: [
        'Custom Web Dashboards & Multiple Specialized Modules',
        'Interactive Calculators & Complex Data Tools',
        'Multi-User Roles & Granular Permissions',
        'Custom REST API & Third-Party System Integrations',
        'AI Automation & Intelligent Workflows',
        'Dedicated Project Manager',
        'Priority SLA Support Agreement',
      ],
      ctaText: 'Request a Custom Quote',
      ctaHref: '/contact?service=Enterprise-Website-Package',
    },
  ];

  // 4. Monthly Care Plans
  const carePlans = [
    {
      name: 'Care Lite',
      price: '₹1,000',
      period: '/ month',
      description: 'Essential hosting, security and maintenance for steady websites.',
      features: [
        'High-Speed Cloud Hosting & SSL',
        'Regular Automated Backups',
        'Security & Uptime Monitoring',
        'Up to 2 Small Content Edits / Month',
      ],
    },
    {
      name: 'Care Plus',
      price: '₹2,000',
      period: '/ month',
      badge: '⭐ Recommended',
      isPopular: true,
      description: 'Proactive upkeep, speed audits and technical assistance.',
      features: [
        'Everything in Care Lite +',
        'Up to 5 Content Edits / Month',
        'Basic SEO & Speed Performance Check',
        'Monthly Website Traffic Summary',
        'Dedicated WhatsApp & Email Support',
      ],
    },
    {
      name: 'Care Pro',
      price: '₹3,000',
      period: '/ month',
      description: 'Continuous growth, priority turnarounds and lead intelligence.',
      features: [
        'Everything in Care Plus +',
        'Up to 10 Content Edits / Month',
        'Priority Technical Turnaround',
        'Small Feature Enhancements',
        'Monthly Analytics & Lead Conversion Report',
      ],
    },
  ];

  // 5. What Every Package Includes
  const whatEveryPackageIncludes = [
    '100% Mobile-Responsive & Tablet Design',
    'Free SSL Security Certificate (HTTPS)',
    'Lead Contact Form & WhatsApp Integration',
    'Google Maps Interactive Location Embed',
    'SEO-Ready Semantic Page Structure',
    'Speed & Performance Optimization',
    'Admin Dashboard (Advanced & above, optional in lower plans)',
    '100% Handover of Source Code & Logins after final payment',
    '15 Days of Post-Launch Free Fixes & Support',
  ];

  // 8. How It Works (5-Step Process)
  const processSteps = [
    {
      step: '01',
      title: 'Free Consultation & Audit',
      desc: 'Tell us about your business goals. We analyze your requirements and review your current site if you have one.',
    },
    {
      step: '02',
      title: 'Written Quotation',
      desc: 'You receive a clear, itemized proposal detailing exact pages, scope, timeline, milestones, and price.',
    },
    {
      step: '03',
      title: 'Advance & Content',
      desc: 'Pay the agreed initial milestone advance. Share your brand logo, images, and core business information.',
    },
    {
      step: '04',
      title: 'Design & Build',
      desc: 'We engineer your website and share an interactive staging draft for your feedback, with revisions included.',
    },
    {
      step: '05',
      title: 'Final Payment & Launch',
      desc: 'Pay the final balance before go-live. We deploy live on your domain, hand over all credentials, and begin post-launch support.',
    },
  ];

  // 9. Smart Features
  const smartFeaturesList = [
    'Lead Management System',
    'Appointment & Consultation Booking',
    'WhatsApp Chat & Automated Triggers',
    'AI Chatbot Customer Support',
    'Custom Inquiry Forms',
    'Dynamic Blog Management',
    'Admin Content Panel',
    'Visitor Analytics Dashboard',
    'Google Maps Location Integration',
    'Social Media Feeds & Links',
    'UPI & Cards Payment Gateway',
    'CRM & Database Integration',
  ];

  // 10. Honest Results Stats
  const resultsStats = [
    { value: '6+', label: 'Verified Projects Delivered', sub: 'Solar, EV, Restaurant, Finance & SaaS' },
    { value: '10–15 Days', label: 'Average Business Launch', sub: 'From content receipt to live deployment' },
    { value: 'Business Hours', label: 'Support by WhatsApp & Email', sub: 'Direct technical response team' },
    { value: 'Cloud Hosting', label: 'SSL & Automated Backups', sub: 'Reliable infrastructure on Care Plans' },
  ];

  // 11. FAQ Items
  const faqItems = [
    {
      question: 'How much does a website cost?',
      answer: 'Our one-time website packages start at ₹15,000 for a clean 5–7 page basic business website, ₹35,000 – ₹70,000 for lead-generating premium websites with calculators, and go up to custom quotes for complex e-commerce, restaurant ordering, or enterprise platforms. All prices exclude GST.',
    },
    {
      question: 'Do you offer discounts?',
      answer: 'We provide transparent, fixed-scope pricing with written milestone quotations. For early-stage startups and early clients, we occasionally run seasonal launch promotions. Contact our team to check currently active offers.',
    },
    {
      question: 'How long does it take to launch?',
      answer: 'Standard business websites typically go live in 10–15 working days after we receive your content, brand logo, and required inputs. Advanced e-commerce and enterprise portals take approximately 3 to 6 weeks depending on custom modules.',
    },
    {
      question: 'What are the payment terms?',
      answer: 'For Basic and Premium packages, payments are split into 50% advance to initiate engineering and 50% before final delivery. For Advanced and Enterprise projects, payments follow a 3-milestone structure: 40% advance, 30% after design approval, and 30% before live launch.',
    },
    {
      question: 'Who owns the website and domain?',
      answer: 'You do! Upon 100% final payment, we hand over full administrative ownership, source code access, and login credentials. You are never locked in.',
    },
    {
      question: 'Do I need a Monthly Care Plan?',
      answer: 'A Care Plan is completely optional. However, it is highly recommended if you want hassle-free cloud hosting, security monitoring, regular backups, and monthly content edits without needing an in-house technical team.',
    },
  ];

  // 12. Who Is This For
  const audienceList = [
    'Small Business Owners & Local Shops',
    'Startups & Emerging Brands',
    'Solar EPC & Clean Energy Companies',
    'Restaurants, Cafes & Cloud Kitchens',
    'Real Estate Developers & Brokers',
    'Schools, Colleges & Coaching Institutes',
    'Clinics, Doctors & Healthcare Centers',
    'Travel Agencies & Tour Operators',
    'NGOs & Social Foundations',
    'Manufacturers & B2B Enterprises',
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 font-inter antialiased min-h-screen relative overflow-hidden">
      
      {/* -------------------- 1. HERO SECTION -------------------- */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#050505] text-white border-b border-slate-800/80 overflow-hidden">
        <HeroBackground />
        
        <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-4 py-1.5 text-xs font-semibold text-slate-200 shadow-sm mb-6 mx-auto">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span>Website Development &amp; Managed Care</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-soehne text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.2] mb-6 max-w-4xl mx-auto">
            Professional Websites for Growing Businesses
          </h1>

          {/* Description */}
          <p className="font-inter text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal mb-8">
            Lead-generating websites with WhatsApp, calculators and automation, built for solar, EV, restaurants, clinics, real estate and local businesses. One-time packages from ₹15,000, with optional monthly care.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-13 px-8 text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105"
            >
              <Link href="/contact?service=Free-Website-Audit">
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
                href="https://wa.me/917307409545?text=Hi%20Aveda%20Technologies,%20I%20am%20interested%20in%20a%20website%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          </div>

          {/* Price Note */}
          <p className="font-inter text-xs text-slate-400 mt-5 tracking-wide">
            Prices are exclusive of GST. Final quote depends on pages and features.
          </p>
        </div>
      </section>

      {/* -------------------- 2. INDUSTRIES WE BUILD FOR (PILL STRIP) -------------------- */}
      <section className="py-6 border-b border-slate-200 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
              Industries We Build For:
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
              {industriesPillList.map((ind) => (
                <span
                  key={ind}
                  className="rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200/80 px-3.5 py-1 text-xs font-medium text-slate-800 transition-colors"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- 3. WHY CHOOSE AVEDA TECHNOLOGIES -------------------- */}
      <section className="py-12 md:py-16 bg-[#f3f4f6] border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              Client-First Value
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              Why Choose Aveda Technologies
            </h2>
            <p className="font-inter mt-3 text-slate-600 text-sm sm:text-base">
              We focus on business growth, clean execution, and transparent partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoosePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 mb-4">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="font-soehne text-base font-bold text-slate-950 mb-2">{pillar.title}</h3>
                <p className="font-inter text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 4. ONE-TIME WEBSITE PACKAGES -------------------- */}
      <section id="packages" className="py-14 md:py-20 bg-white relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              One-Time Investment
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              Website Packages
            </h2>
            <p className="font-inter mt-3 text-slate-600 text-sm sm:text-base">
              All prices exclude GST. Domain and hosting are charged at actual cost unless you choose a Care Plan below.
            </p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {websitePackages.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl bg-white',
                  plan.isPopular
                    ? 'border-red-500 shadow-xl ring-2 ring-red-500/20'
                    : 'border-slate-200 hover:border-red-500/30'
                )}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-red-600 px-4 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {!plan.isPopular && (
                    <div className="inline-block rounded-full bg-slate-100 border border-slate-200 px-3 py-0.5 text-[10px] font-bold text-slate-700 mb-3">
                      {plan.badge}
                    </div>
                  )}

                  <h3 className="font-soehne text-lg font-bold text-slate-950 mt-1">{plan.name}</h3>
                  <p className="font-inter mt-1.5 text-xs text-slate-600 leading-relaxed min-h-[36px]">{plan.tagline}</p>

                  <div className="my-5 border-y border-slate-100 py-4">
                    <span className="font-soehne text-xl sm:text-2xl font-bold text-slate-950 block">
                      {plan.price}
                    </span>
                    <span className="font-inter text-[11px] text-slate-500 mt-0.5 block">{plan.period}</span>
                  </div>

                  <div className="space-y-3">
                    <p className="font-inter text-[11px] font-bold uppercase tracking-wider text-slate-900">
                      {plan.includesHeading}
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-700 font-inter">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-red-600 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-3">
                  <Button
                    asChild
                    size="lg"
                    className={cn(
                      'w-full font-bold h-11 text-xs uppercase tracking-wider transition-all rounded-xl',
                      plan.isPopular
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-md'
                        : 'border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200'
                    )}
                    variant={plan.isPopular ? 'default' : 'outline'}
                  >
                    <Link href={plan.ctaHref}>
                      {plan.ctaText} <MoveRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 5. MONTHLY CARE PLANS -------------------- */}
      <section id="care-plans" className="py-14 md:py-20 bg-[#f3f4f6] relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              Optional Monthly Upkeep
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              Monthly Care Plans
            </h2>
            <p className="font-inter mt-3 text-slate-600 text-sm sm:text-base">
              Hosting, security and upkeep after launch. Billed monthly or yearly. Extra work beyond plan limits is quoted separately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {carePlans.map((care) => (
              <div
                key={care.name}
                className={cn(
                  'relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:shadow-xl bg-white',
                  care.isPopular
                    ? 'border-red-500 shadow-xl ring-2 ring-red-500/20'
                    : 'border-slate-200 hover:border-red-500/30'
                )}
              >
                {care.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-red-600 px-4 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                    {care.badge}
                  </div>
                )}

                <div>
                  <h3 className="font-soehne text-lg font-bold text-slate-950">{care.name}</h3>
                  <p className="font-inter text-xs text-slate-600 mt-1 min-h-[32px]">{care.description}</p>

                  <div className="my-5 border-y border-slate-100 py-3">
                    <span className="font-soehne text-2xl font-bold text-slate-950">{care.price}</span>
                    <span className="font-inter text-xs text-slate-500 ml-1">{care.period}</span>
                  </div>

                  <ul className="space-y-2.5">
                    {care.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-700 font-inter">
                        <Check className="h-4 w-4 flex-shrink-0 text-red-600 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-3">
                  <Button
                    asChild
                    variant={care.isPopular ? 'default' : 'outline'}
                    className={cn(
                      'w-full font-bold h-10 text-xs uppercase tracking-wider rounded-xl',
                      care.isPopular
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'border-slate-300 hover:bg-slate-100'
                    )}
                  >
                    <Link href={`/contact?service=Care-Plan-${care.name.replace(/\s+/g, '-')}`}>
                      Choose {care.name}
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* -------------------- 8. WHAT EVERY PACKAGE INCLUDES -------------------- */}
      <section className="py-14 md:py-20 bg-white relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              Standard Quality
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              What Every Package Includes
            </h2>
            <p className="font-inter mt-3 text-slate-600 text-sm sm:text-base">
              Every website we build is delivered with these foundational standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatEveryPackageIncludes.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>
                <span className="font-inter text-xs text-slate-800 font-medium leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 9. HOW IT WORKS & PAYMENT TERMS -------------------- */}
      <section className="py-14 md:py-20 bg-[#f3f4f6] relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              Transparent Process
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              How It Works
            </h2>
            <p className="font-inter mt-3 text-slate-600 text-sm sm:text-base">
              Clear 5-step milestone delivery with no ambiguity or surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="font-soehne text-2xl font-bold text-red-600 block mb-2">{step.step}</span>
                  <h3 className="font-soehne text-xs font-bold text-slate-950 mb-2">{step.title}</h3>
                  <p className="font-inter text-[11px] text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Payment Terms Highlight Banner */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">Milestone Payment Terms</span>
              <h4 className="font-soehne text-base font-bold text-slate-950">Clear, fair, and tied to progress:</h4>
              <p className="font-inter text-xs text-slate-600 max-w-2xl leading-relaxed">
                <strong>Basic &amp; Premium:</strong> 50% advance to start + 50% before final delivery. <br />
                <strong>Advanced &amp; Enterprise:</strong> 40% advance, 30% after design approval, and 30% before live launch.
              </p>
            </div>
            <Button asChild className="rounded-xl px-6 h-11 text-xs font-bold bg-slate-950 hover:bg-slate-800 text-white shrink-0">
              <Link href="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* -------------------- 10. SMART FEATURES YOU CAN ADD -------------------- */}
      <section className="py-12 md:py-16 bg-white relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">Scalable Architecture</span>
            <h2 className="font-soehne text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Smart Features You Can Add
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {smartFeaturesList.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800"
              >
                <Sparkles className="h-3.5 w-3.5 text-red-600" />
                <span>{feature}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 11. HONEST RESULTS & TECHNOLOGIES WE USE -------------------- */}
      <section className="py-14 md:py-20 bg-[#050505] text-white relative border-b border-slate-800">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Honest Stats */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-500/30 text-red-400 bg-red-950/20">
              Verified Track Record
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Proven Delivery &amp; Honest Metrics
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {resultsStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center">
                <span className="font-soehne text-3xl font-bold text-red-500 block mb-2">{stat.value}</span>
                <h4 className="font-soehne text-xs font-bold text-slate-200 mb-1">{stat.label}</h4>
                <p className="font-inter text-[11px] text-slate-400">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Technologies We Use */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 text-center max-w-4xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-3">
              Technologies We Build With
            </span>
            <div className="flex flex-wrap justify-center items-center gap-3 text-xs font-medium text-slate-300">
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">React.js &amp; Next.js</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">Node.js</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">Tailwind CSS</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">MySQL &amp; PostgreSQL</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">REST APIs</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold">AI &amp; Automation Tools</span>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- 12. WHO IS THIS FOR -------------------- */}
      <section className="py-12 md:py-16 bg-[#f3f4f6] relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">Ideal Client Fit</span>
            <h2 className="font-soehne text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Who Is This For?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
            {audienceList.map((aud) => (
              <div
                key={aud}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs font-semibold text-slate-800 shadow-2xs"
              >
                {aud}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- 13. FAQ SECTION (ACCORDION) -------------------- */}
      <section id="faq" className="py-14 md:py-20 bg-white relative border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4 border-red-300 text-red-700 bg-red-50">
              Frequently Asked Questions
            </Badge>
            <h2 className="font-soehne text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
              Clear Answers Before You Start
            </h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-soehne text-sm sm:text-base font-bold text-slate-950 hover:text-red-600 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200',
                        isOpen && 'rotate-180 text-red-600'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 font-inter leading-relaxed border-t border-slate-200/60 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------- 14. FINAL CALL-TO-ACTION -------------------- */}
      <section className="py-16 md:py-24 bg-[#050505] text-white relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <Badge variant="outline" className="mb-6 border-red-500/30 text-red-400 bg-red-950/20">
            Start Your Digital Transformation
          </Badge>
          <h2 className="font-soehne text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
            Ready to launch a website that brings you customers?
          </h2>
          <p className="font-inter text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Get a free website audit and a written quote within 24 hours. No sales pitch, just actionable recommendations.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-13 px-8 text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg shadow-red-600/30 transition-all duration-300 hover:scale-105"
            >
              <Link href="/contact?service=Start-Website-Project">
                Start Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 px-8 text-sm font-bold border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full transition-all"
            >
              <Link href="/contact?service=Book-Discovery-Call">
                Book Discovery Call
              </Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
