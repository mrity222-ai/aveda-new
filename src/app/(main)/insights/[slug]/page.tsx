import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, Linkedin, Twitter, Instagram, Mail, Calendar, MapPin, Share2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ArticleData {
  slug: string;
  category: string;
  date: string;
  location: string;
  title: string;
  lead: string;
  paragraphs: string[];
  quotes?: {
    speaker: string;
    role: string;
    text: string;
  }[];
  aboutText: string;
  image: string;
}

const articlesMap: Record<string, ArticleData> = {
  'ai-innovation-engine': {
    slug: 'ai-innovation-engine',
    category: 'Architecture Guide',
    date: 'AUGUST 06, 2026',
    location: 'LUCKNOW & NCR',
    title: "Architecting Autonomous AI Operations & Business Workflows for Growing Companies",
    lead: "A technical breakdown by Aveda Technologies on implementing reliable AI agents, automated WhatsApp CRM triggers, and real-time lead pipelines in modern business applications.",
    paragraphs: [
      "Modern businesses lose up to 40% of their prospective leads simply due to slow manual response times. When a potential client inquires through a website form or social media ad, every minute of delay reduces conversion likelihood. Building autonomous AI workflows bridges this gap by providing immediate, intelligent interactions without overwhelming human staff.",
      "At Aveda Technologies, we architecture agentic AI workflows that connect customer intake channels directly to operational backends. By combining large language models with deterministic API webhooks, our systems validate lead intent, answer product queries, calculate preliminary estimates, and schedule appointments instantly.",
      "Unlike rigid rule-based chatbots of the past, modern agentic systems utilize dynamic retrieval to understand customer nuance in multiple languages and dialects, including Hindi and English. This is particularly transformative for local sectors like solar energy, healthcare, and educational institutes.",
      "Furthermore, our architecture prioritizes robust guardrails. When an inquiry falls outside predefined business policies or requires human judgment, the system smoothly hands off the conversation to human representatives via WhatsApp or CRM with complete conversational context.",
      "By eliminating repetitive manual data entry, businesses can scale their customer acquisition velocity while keeping operational overhead lean and predictable."
    ],
    quotes: [
      {
        speaker: "Deepak Yadav",
        role: "Automation Architect & Founder, Aveda Technologies",
        text: "The objective of business AI is not novelty—it is tangible operational leverage. Automating first-touch inquiries and qualification allows sales teams to focus purely on high-intent closing conversations."
      },
      {
        speaker: "Raj Mani",
        role: "Lead Systems Engineer, Aveda Technologies",
        text: "By designing reliable webhooks between Next.js frontends and WhatsApp APIs, we build automation that works reliably 24/7 without dropped messages or data loss."
      }
    ],
    aboutText: "Aveda Technologies is a digital engineering and business automation studio based in Lucknow, building high-performance websites, custom web applications, and WhatsApp automation workflows for solar, clean energy, restaurants, and growing enterprises.",
    image: '/ins/clean_minimalist_software_dashboard_interface_on_a_sleek.png'
  },
  'saas-innovation-award': {
    slug: 'saas-innovation-award',
    category: 'Engineering',
    date: 'AUGUST 04, 2026',
    location: 'LUCKNOW & NOIDA',
    title: 'Building Scalable Cloud Platforms & High-Speed Multi-Tenant Web Applications',
    lead: 'How Aveda Technologies engineers modular web platforms, custom management portals, and cloud SaaS products with Next.js, Node.js, and PostgreSQL.',
    paragraphs: [
      'Building web applications for growing businesses demands a delicate balance between rapid time-to-market and long-term architectural stability. Choosing the wrong foundational stack often leads to costly rewrites once user traffic and data volume surge.',
      'Our engineering approach relies on modern, battle-tested technologies: Next.js with React Server Components for rapid frontend delivery and SEO dominance, robust Node.js and TypeScript backends, and relational databases like PostgreSQL optimized with connection pooling and strict schema validation.',
      'For platforms requiring multi-tenant separation—such as CRM systems, restaurant ordering dashboards, and renewable energy asset trackers—we implement row-level security (RLS) and strict tenant isolation to guarantee privacy and performance.',
      'With 6+ live client platforms and 3 proprietary software solutions engineered in-house, Aveda Technologies focuses on clean code, automated backups, and developer-friendly documentation for complete client ownership.'
    ],
    quotes: [
      {
        speaker: 'Deepak Yadav',
        role: 'Technical Lead, Aveda Technologies',
        text: 'Every line of code we write is delivered with full client ownership. We build transparent systems that our clients can confidently scale without vendor lock-in.'
      }
    ],
    aboutText: 'Aveda Technologies delivers custom web development, cloud dashboards, WhatsApp automation, and full-stack software solutions for businesses ready to scale.',
    image: '/ins/luxury_corporate_office_skyscraper_interior_with_glass_w.png'
  },
  'digital-transformation-report': {
    slug: 'digital-transformation-report',
    category: 'Industry Playbook',
    date: 'JULY 29, 2026',
    location: 'LUCKNOW & NCR',
    title: 'Why Solar, EV & Local Businesses Need Integrated Websites and Automation in 2026',
    lead: 'How clean energy providers, clinics, restaurants, and service businesses in India are eliminating manual friction through custom websites, calculators, and automated lead tracking.',
    paragraphs: [
      'In traditional service businesses, customer acquisition is often fragmented: advertisements drive inquiries to personal phone numbers, leads are recorded in handwritten notebooks or scattered spreadsheets, and follow-ups depend on busy staff members.',
      'A modern lead-generating website replaces this chaos with a cohesive digital system. For solar EPC contractors, an interactive savings calculator allows homeowners and factory operators to instantly project their subsidy benefits and monthly electricity savings.',
      'When an inquiry is submitted, automated alerts notify the sales team via WhatsApp within seconds. Concurrently, the prospect receives a branded confirmation packet detailing installation timelines and subsidy requirements.',
      'By turning a static brochure website into an active lead-capture engine, businesses consistently experience higher conversion rates, shorter sales cycles, and superior customer trust.'
    ],
    aboutText: 'Aveda Technologies specializes in building websites with integrated calculators, WhatsApp click-to-chat, and custom lead automation for growing Indian businesses.',
    image: '/ins/high_end_real_estate_architectural_photography_of_a_mini.png'
  },
  'whatsapp-automation-case-study': {
    slug: 'whatsapp-automation-case-study',
    category: 'Case Study',
    date: 'JULY 15, 2026',
    location: 'DELHI NCR & GLOBAL',
    title: 'How Multi-Channel WhatsApp Automation Reduced Enterprise Support Workload by 85%',
    lead: 'A deep-dive case study into how Aveda Technologies\' proprietary Marketing & Support Automation Engine helped a high-growth enterprise automate 100,000+ monthly customer conversations.',
    paragraphs: [
      'In today\'s instant messaging economy, customers expect immediate responses. Traditional email ticketing and manual chat support create bottlenecks, leading to dropped leads and lower conversion rates.',
      'Aveda Technologies deployed an end-to-end WhatsApp Business API solution powered by agentic AI that automatically qualifies incoming leads, answers complex FAQs, schedules appointments, and synchronizes real-time data with central CRM databases.',
      'The outcome was a 85% reduction in manual support ticket volume, a 3.4x boost in lead conversion rates, and 24/7 customer resolution without expanding support headcount.'
    ],
    aboutText: 'Aveda Technologies specializes in AI calling agents, WhatsApp messaging automation, custom web/mobile development, and full-stack enterprise solutions.',
    image: '/ins/modern_university_architecture_or_a_high_tech_classroom_wit.png'
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const article = articlesMap[resolvedParams.slug] || articlesMap['ai-innovation-engine'];
  return {
    title: `${article.title} | Aveda Technologies Insights`,
    description: article.lead,
  };
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = articlesMap[resolvedParams.slug] || articlesMap['ai-innovation-engine'];

  return (
    <div className="bg-[#f5f2eb] text-slate-950 font-inter antialiased min-h-screen">
      {/* -------------------- BREADCRUMB BAR -------------------- */}
      <div className="bg-[#eee8dc] border-b border-[#e2dcd0] py-3.5 px-6">
        <div className="container max-w-6xl mx-auto flex items-center gap-2 text-xs sm:text-sm text-slate-950 font-medium overflow-x-auto">
          <Link href="/" className="hover:text-red-600 transition-colors shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link href="/insides" className="hover:text-red-600 transition-colors shrink-0">
            Insights
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-red-600 font-semibold truncate">{article.category}</span>
        </div>
      </div>

      {/* -------------------- HERO BANNER (TECH MAHINDRA DARK NAVY GRID STYLE) -------------------- */}
      <section className="relative bg-[#06081e] text-white py-12 sm:py-12 px-6 overflow-hidden border-b border-slate-800">
        {/* Geometric Isometric Linear Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.22] z-0 overflow-hidden">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="article-hero-grid" width="160" height="160" patternUnits="userSpaceOnUse">
                <path d="M 160 0 L 0 160 M 0 0 L 160 160 M 80 0 L 80 160 M 0 80 L 160 80" fill="none" stroke="#ffffff" strokeWidth="1.2" />
                <path d="M 0 40 L 160 40 M 0 120 L 160 120 M 40 0 L 40 160 M 120 0 L 120 160" fill="none" stroke="#ffffff" strokeWidth="0.6" strokeDasharray="3 3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#article-hero-grid)" />
          </svg>
        </div>

        {/* Radial Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-transparent to-red-900/15 pointer-events-none z-0" />

        <div className="container relative z-10 max-w-5xl mx-auto">
          <Badge variant="outline" className="mb-6 border-red-500/50 bg-red-500/10 text-red-400 uppercase tracking-widest text-xs px-3.5 py-1">
            {article.category}
          </Badge>
          
          <h1 className="font-soehne text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.03em] leading-[1.12] text-white max-w-4xl">
            {article.title}
          </h1>
        </div>
      </section>

      {/* -------------------- MAIN ARTICLE BODY (WARM CREAM DESIGN) -------------------- */}
      <section className="py-12 sm:py-14 px-6">
        <div className="container max-w-4xl mx-auto">
          
          {/* Dateline & Location */}
          <div className="mb-8 pb-6 border-b border-[#e2dcd0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-950">
              <MapPin className="w-4 h-4 text-red-600" />
              <span>{article.location}</span>
              <span className="text-slate-400">|</span>
              <Calendar className="w-4 h-4 text-red-600 ml-1" />
              <span>{article.date}</span>
            </div>

            <Button asChild size="sm" variant="outline" className="rounded-full border-[#d8d2c4] bg-[#faf8f3] text-slate-950 hover:bg-white text-xs">
              <Link href="/insides">
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Insights
              </Link>
            </Button>
          </div>

          {/* Lead Paragraph */}
          <p className="font-inter text-lg sm:text-xl font-semibold text-slate-950 leading-relaxed mb-8">
            <span className="font-bold text-slate-950 underline decoration-red-600/40 underline-offset-4 mr-2">
              Aveda Technologies
            </span>
            {article.lead}
          </p>

          {/* Featured Article Image */}
          {article.image && (
            <div className="relative w-full h-[300px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl mb-10 border border-[#e2dcd0]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Body Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-slate-950 leading-relaxed font-normal">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Executive Quotes Section */}
          {article.quotes && article.quotes.length > 0 && (
            <div className="my-12 space-y-6">
              {article.quotes.map((quote, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl bg-[#eee8dc]/70 border-l-4 border-red-600 border-y border-r border-[#e2dcd0] shadow-sm"
                >
                  <p className="font-inter text-base sm:text-lg italic text-slate-950 leading-relaxed mb-4">
                    &ldquo;{quote.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-soehne text-base font-bold text-slate-950">
                      {quote.speaker}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-950 font-medium">
                      {quote.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* About Aveda Technologies Section */}
          <div className="mt-12 pt-10 border-t border-[#e2dcd0]">
            <h2 className="font-soehne text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-4">
              About Aveda Technologies
            </h2>
            <p className="font-inter text-base text-slate-950 leading-relaxed mb-8">
              {article.aboutText}
            </p>

            <p className="text-xs sm:text-sm font-semibold text-slate-950 mb-4">
              For more information on how Aveda Technologies can accelerate your business scale, please visit{' '}
              <Link href="/contact" className="text-red-600 hover:underline font-bold">
                https://avedatechnologies.com/contact
              </Link>
            </p>

            {/* Social Channels & Media Contact */}
            <div className="pt-6 border-t border-[#e2dcd0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-950 mb-2">
                  Our Social Media Channels
                </p>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#1c1b18] hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#1c1b18] hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/avedatechnologies/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#1c1b18] hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-950 mb-1">
                  For media & press inquiries:
                </p>
                <a
                  href="mailto:info@avedatechnologies.com"
                  className="text-xs sm:text-sm text-red-600 hover:underline font-semibold flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email: info@avedatechnologies.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
