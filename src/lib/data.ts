
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';
import {
  Briefcase,
  Code2,
  Cpu,
  LineChart,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Users,
} from 'lucide-react';

const findImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback image if not found
    return {
      id: 'fallback',
      description: 'Fallback image',
      imageUrl: 'https://picsum.photos/seed/fallback/600/400',
      imageHint: 'abstract',
    };
  }
  return image;
};

export const navLinks = [
  {
    href: '/services',
    label: 'Services',
    isMegaMenu: true,
  },
  { href: '/products', label: 'Products' },
  { href: '/partners', label: 'Partners' },
  { href: '/about', label: 'About' },
  { href: '/works', label: 'Portfolio' },
  { href: '/insides', label: 'Insights' },
  { href: '/industries', label: 'Industries' },
  { href: '/case-studies', label: 'Case Studies' },
];

export const trustLogos = [
  { name: 'InnovateX' },
  { name: 'QuantumLeap' },
  { name: 'Stellar Solutions' },
  { name: 'Apex Enterprises' },
  { name: 'Nexus Dynamics' },
];

export const services = [
  {
    slug: 'web-development',
    title: 'Web Development',
    description: 'We build high-performance, secure, and scalable websites that drive business growth. Our solutions are tailored to your specific needs, from corporate sites to complex SaaS platforms.',
    icon: Code2,
    details: [
      'Corporate websites & Portals',
      'E-commerce platforms',
      'SaaS products & Dashboards',
      'CMS & API Development',
    ],
    imageId: 'service-web-dev',
  },
  {
    slug: 'app-development',
    title: 'App Development',
    description: 'From concept to launch, we create engaging and intuitive mobile applications for iOS and Android. Our apps are built for performance, scalability, and an exceptional user experience.',
    icon: Smartphone,
    details: ['Native iOS & Android Apps', 'Cross-platform Development', 'App Maintenance & Support'],
    imageId: 'service-app-dev',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Our design process is centered around your users. We craft beautiful, functional, and user-friendly interfaces that not only look great but also drive engagement and conversions.',
    icon: PenTool,
    details: ['User Research & Personas', 'Wireframing & Prototyping', 'Intuitive UI Design', 'Usability Testing'],
    imageId: 'service-ui-ux',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital & Performance Marketing',
    description: 'We run data-driven marketing campaigns that deliver measurable results. Our strategies are designed to increase your visibility, attract qualified leads, and maximize your ROI.',
    icon: LineChart,
    details: [
      'Social Media Marketing',
      'Paid Advertising (PPC)',
      'Content Marketing & Strategy',
      'Conversion Rate Optimization',
    ],
    imageId: 'service-digital-marketing',
  },
  {
    slug: 'seo-optimization',
    title: 'SEO & Optimization',
    description: 'Climb the search rankings and connect with your audience. We use proven SEO techniques to increase your organic traffic, enhance your online presence, and boost your credibility.',
    icon: Search,
    details: ['On-Page & Technical SEO', 'Keyword Research & Strategy', 'Link Building', 'Performance Audits'],
    imageId: 'service-seo',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    description: 'Leverage the power of Artificial Intelligence to automate processes, gain insights, and create smarter products. We build custom AI solutions that give you a competitive edge.',
    icon: Cpu,
    details: ['Custom AI/ML Models', 'AI-powered Chatbots', 'Business Process Automation', 'Data Analytics'],
    imageId: 'service-ai',
  },
];

export const whyChooseUs = [
  {
    title: 'Result-Oriented Approach',
    description: 'We focus on delivering measurable results that align with your business goals.',
    icon: LineChart,
  },
  {
    title: 'Expert Team',
    description: 'Our team of certified professionals is dedicated to your project\'s success.',
    icon: Users,
  },
  {
    title: 'Innovative Technology',
    description: 'We leverage the latest technologies to build future-proof solutions.',
    icon: Cpu,
  },
  {
    title: 'Transparent Communication',
    description: 'We believe in clear, honest, and continuous communication with our clients.',
    icon: PenTool,
  },
];

export const stats = [
  { value: '6+', label: 'Delivered Projects' },
  { value: '3', label: 'Proprietary SaaS Solutions' },
  { value: '10–15 Days', label: 'Average Launch Timeline' },
  { value: '100%', label: 'Client Code Ownership' },
];

export interface CaseStudyProject {
  slug: string;
  title: string;
  subtitle?: string;
  clientName?: string;
  location?: string;
  description: string;
  tags: string[];
  category: string;
  websiteUrl: string;
  isExternal?: boolean;
  challenge?: string;
  solution?: string;
  features?: string[];
  result?: string;
  resultBadge?: string;
  image: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
}

export const portfolioProjects: CaseStudyProject[] = [
  {
    slug: 'raghav-rasoi',
    title: 'Raghav Rasoi',
    subtitle: 'Pure Veg Restaurant & Cloud Kitchen Online Ordering',
    clientName: 'Raghav Rasoi Hospitality',
    location: 'Lucknow, Uttar Pradesh',
    description: 'Authentic Pure Veg Restaurant & Catering Services. Direct online ordering platform with WhatsApp order dispatch and 0% commission.',
    tags: ['Restaurant', 'Online Ordering', 'WhatsApp Automation', 'Payment Gateway'],
    category: 'Food & Hospitality',
    websiteUrl: 'https://raghavrasoi.com/',
    isExternal: true,
    challenge: 'High 25–30% aggregator commissions on Swiggy and Zomato were eroding food margins, while phone order-taking was chaotic during peak dinner hours.',
    solution: 'Engineered a direct Next.js ordering web app featuring an interactive digital menu, instant UPI and Cash on Delivery checkout, and automated WhatsApp order dispatch directly to the kitchen.',
    features: ['Instant WhatsApp Kitchen Dispatch', 'Zero Commission Web Ordering', 'Interactive Category Menu & Add-ons', 'Mobile-First Responsive Checkout'],
    result: 'Zero third-party commission on direct repeat orders, instantaneous customer notifications, and automated order tracking.',
    resultBadge: '0% Commission Direct Orders',
    image: {
      id: 'raghav-rasoi',
      description: 'Raghav Rasoi Online Food Ordering Platform',
      imageUrl: '/pot/food.png',
      imageHint: 'restaurant online ordering website',
    },
  },
  {
    slug: 'ons-sustainable-energy',
    title: 'ONS Sustainable Energy Solutions',
    subtitle: 'Industrial & Commercial Solar EPC Power Systems',
    clientName: 'ONS Sustainable Energy Ltd',
    location: 'Delhi NCR & North India',
    description: 'Leading Solar EPC Company in India | Residential, Commercial & Industrial Solar power installations with interactive ROI calculations.',
    tags: ['Solar EPC', 'Sustainable Energy', 'Industrial Solar', 'Savings Calculator'],
    category: 'Solar EPC',
    websiteUrl: 'https://ons.co.in/',
    isExternal: true,
    challenge: 'Industrial & commercial solar prospects require intricate estimations regarding roof capacity, capital expenditure, and subsidy payback before engaging sales reps.',
    solution: 'Designed a modern solar corporate portal equipped with an interactive Solar ROI & Electricity Savings Calculator, capturing high-intent inquiries with pre-filled plant capacity data.',
    features: ['Solar ROI & Subsidy Calculator', 'Industrial Project Portfolio Showcase', 'Automated Lead Qualification Form', 'Technical Equipment Specifications'],
    result: 'Leads arrive pre-qualified with monthly electric bill and roof dimensions, reducing initial sales screening time by over 70%.',
    resultBadge: 'Pre-Qualified Solar Inquiries',
    image: {
      id: 'ons-energy',
      description: 'ONS Sustainable Energy Solutions',
      imageUrl: '/pot/ONS Sustainable Energy.png',
      imageHint: 'solar epc company india',
    },
  },
  {
    slug: 'sky-renewable',
    title: 'Sky Renewable',
    subtitle: 'Turn-Key Solar Power Engineering & EPC Installations',
    clientName: 'Sky Renewable Energy',
    location: 'North India',
    description: 'A Complete Solar Solution delivering turn-key solar power plants, green energy engineering, and automated technical quote pipelines.',
    tags: ['Renewable Energy', 'Complete Solar', 'Turnkey Solutions', 'Quote Automation'],
    category: 'Solar EPC',
    websiteUrl: 'https://skyrenewable.in/',
    isExternal: true,
    challenge: 'Sky Renewable needed an authoritative institutional web presence to qualify for municipal and corporate rooftop tenders against large national players.',
    solution: 'Built a sleek engineering-first digital portal showcasing completed MW capacity, tier-1 panel certifications, compliance documents, and automated project quote requests.',
    features: ['MegaWatt Installation Showcase', 'Corporate Quote Request Funnel', 'Clean Energy Certification Display', 'WhatsApp Direct Technical Helpline'],
    result: 'Professional digital footprint allowing the company to bid confidently for multi-kilowatt institutional and commercial solar installations.',
    resultBadge: 'Institutional Tender Readiness',
    image: {
      id: 'sky-renewable',
      description: 'Sky Renewable Solar Solutions',
      imageUrl: '/pot/sky renewable.png',
      imageHint: 'complete solar solution',
    },
  },
  {
    slug: 'shiv-mahaluxmi-solar',
    title: 'Shiv Mahaluxmi Solar Energy',
    subtitle: 'Rooftop Solar Solutions & PM Surya Ghar Yojana EPC',
    clientName: 'Shiv Mahaluxmi Solar',
    location: 'Meerut, Uttar Pradesh',
    description: 'Best Solar Company in Meerut | Rooftop Solar Systems for Commercial & Residential with top local search rankings.',
    tags: ['Solar Energy', 'Rooftop Solar', 'Local SEO', 'PM Surya Ghar'],
    category: 'Solar EPC',
    websiteUrl: 'https://shivmahaluxmisolar.com/',
    isExternal: true,
    challenge: 'Competing against dozens of local unorganized contractors in Meerut and Western UP, the client lacked visibility among homeowners searching for government solar subsidies.',
    solution: 'Developed a high-speed rooftop solar website optimized for Local Google Search, featuring dedicated pages for PM Surya Ghar subsidy schemes, residential packages, and quick click-to-call buttons.',
    features: ['PM Surya Ghar Subsidy Guide', 'Google Business Profile Synchronization', 'One-Tap Click to WhatsApp / Call', 'Real Installation Photo Gallery'],
    result: 'Achieved high local visibility for "Best Solar Company in Meerut", generating consistent homeowner installation inquiries every week.',
    resultBadge: 'Top Local Search Visibility',
    image: {
      id: 'shiv-mahaluxmi',
      description: 'Shiv Mahaluxmi Solar Energy',
      imageUrl: '/pot/shiv mahaluxmi.png',
      imageHint: 'solar rooftop installer website',
    },
  },
  {
    slug: 'vloxia',
    title: 'VLOXIA',
    subtitle: 'Cloud SaaS Automation & Enterprise Workflow Acceleration',
    clientName: 'VLOXIA Technologies',
    location: 'Cloud Platform',
    description: 'Modern SaaS & Cloud Technology Platform designed for enterprise workflow acceleration, seamless self-serve user onboarding, and robust performance.',
    tags: ['SaaS Platform', 'Workflow Automation', 'Cloud Tech', 'Next.js App Router'],
    category: 'SaaS & AI Tools',
    websiteUrl: 'https://vloxia.in/',
    isExternal: true,
    challenge: 'A complex multi-featured software suite needed an intuitive public portal that clearly explained technical workflows without confusing prospective enterprise buyers.',
    solution: 'Engineered an ultra-fast Next.js platform with modular feature walkthroughs, responsive interactive preview tabs, and clean self-serve onboarding pipelines.',
    features: ['Sub-Second Page Transitions (<1.2s)', 'Interactive Feature Walkthroughs', 'Enterprise Multi-Tier Architecture', 'Self-Serve Sign-Up Funnel'],
    result: 'Streamlined product demo experience resulting in higher visitor retention and frictionless trial sign-ups.',
    resultBadge: 'Ultra-Fast <1.2s Load Time',
    image: {
      id: 'vloxia',
      description: 'VLOXIA SaaS Platform',
      imageUrl: '/pot/sa.png',
      imageHint: 'modern cloud saas software portal',
    },
  },
  {
    slug: 'the-stock-times',
    title: 'The Stock Times',
    subtitle: 'Financial Media & Real-Time Stock Market Intelligence',
    clientName: 'The Stock Times Media',
    location: 'FinTech Media',
    description: 'Premier Financial & Stock Market News Media Portal delivering real-time market analysis, stock trends, and retail investor intelligence.',
    tags: ['FinTech Media', 'Stock News', 'High Performance', 'ISR Engine'],
    category: 'Finance & Media',
    websiteUrl: 'https://thestocktimes.online/',
    isExternal: true,
    challenge: 'A high-velocity financial publication experiencing traffic spikes needed instant page rendering without crashing or showing slow layout shifts during market hours.',
    solution: 'Constructed a modern news portal with Next.js Incremental Static Regeneration (ISR), automated social share metadata, optimized ad placements, and fast content categorization.',
    features: ['Sub-Second Article Rendering via ISR', 'Mobile-Optimized Financial News Feed', 'Zero Cumulative Layout Shift (CLS)', 'Automated Social Media Card Previews'],
    result: 'Flawless performance during market-hour traffic surges with 95+ Google PageSpeed score on mobile devices.',
    resultBadge: '95+ Mobile PageSpeed Score',
    image: {
      id: 'the-stock-times',
      description: 'The Stock Times Financial Media Portal',
      imageUrl: '/pot/ca.png',
      imageHint: 'financial stock market media website',
    },
  },
  {
    slug: 'marketing-automation-engine',
    title: 'Marketing Automation Engine',
    subtitle: 'Multi-Channel WhatsApp & CRM Broadcast Engine',
    clientName: 'Proprietary Solution by Aveda Technologies',
    location: 'Proprietary SaaS',
    description: 'Proprietary multi-channel marketing automation platform that automates WhatsApp broadcasts, lead nurturing, and CRM sync.',
    tags: ['Proprietary SaaS', 'WhatsApp API', 'Lead Nurturing', 'CRM Pipeline'],
    category: 'SaaS & AI Tools',
    websiteUrl: '/products',
    isExternal: false,
    challenge: 'Service businesses needed a reliable way to automate WhatsApp messages, qualify leads, and synchronize inquiries without juggling multiple expensive SaaS subscriptions.',
    solution: 'Built an integrated automation platform connecting Meta WhatsApp Cloud API directly with CRM lead stages, automated follow-up sequences, and team assignment.',
    features: ['Official WhatsApp Business API Sync', 'Trigger-Based Broadcast Sequences', 'Centralized Multi-Agent Inbox', 'Live Webhook Event Attribution'],
    result: 'Reduces manual lead follow-up effort by up to 80% while ensuring zero dropped inquiries.',
    resultBadge: '80% Less Manual Follow-up',
    image: {
      id: 'marketing-saas',
      description: 'Marketing Automation Engine',
      imageUrl: '/pot/saas.png',
      imageHint: 'marketing automation saas dashboard',
    },
  },
  {
    slug: 'hrms-workplace-saas',
    title: 'HRMS Workplace Management SaaS',
    subtitle: 'Attendance, Leave, Payroll & Employee Portal',
    clientName: 'Proprietary Solution by Aveda Technologies',
    location: 'Proprietary SaaS',
    description: 'Proprietary Human Resource Management System automating attendance, leave approvals, payroll processing, and employee metrics.',
    tags: ['Proprietary SaaS', 'HRMS Automation', 'Payroll Engine', 'Role-Based Access'],
    category: 'SaaS & AI Tools',
    websiteUrl: '/products',
    isExternal: false,
    challenge: 'Growing companies struggle with fragmented employee management using spreadsheets for attendance, leave requests, and salary calculation.',
    solution: 'Engineered an end-to-end HRMS platform with employee self-service, geolocation punch-in, automated leave approval hierarchy, and one-click salary slip generation.',
    features: ['Employee Self-Service Dashboard', 'Attendance & Geolocation Clock-in', 'Multi-Tier Leave Approval Hierarchy', 'Automated Payroll & Salary Slips'],
    result: 'Eliminates payroll errors and saves HR managers over 15 hours every month on administrative paperwork.',
    resultBadge: 'Automated Attendance & Payroll',
    image: {
      id: 'hrms-saas',
      description: 'HRMS Workplace Management SaaS',
      imageUrl: '/pot/erp.png',
      imageHint: 'hrms enterprise dashboard software',
    },
  },
  {
    slug: 'ai-sales-crm',
    title: 'AI Sales CRM & Lead Intelligence',
    subtitle: 'AI-Powered Lead Scoring & Voice Agent Pipeline',
    clientName: 'Proprietary Solution by Aveda Technologies',
    location: 'Proprietary SaaS',
    description: 'AI-driven lead qualification and sales forecasting CRM built for scaling sales teams and automating pipeline stages.',
    tags: ['Proprietary SaaS', 'AI CRM', 'Lead Qualification', 'Voice AI Integration'],
    category: 'SaaS & AI Tools',
    websiteUrl: '/products',
    isExternal: false,
    challenge: 'Sales teams waste hours calling cold or unqualified numbers while hot prospects turn cold due to delayed initial contact.',
    solution: 'Developed an intelligent CRM that automatically scores inbound leads, triggers AI voice or WhatsApp screening conversations, and assigns qualified meetings to sales closers.',
    features: ['Automated Lead Intent Scoring', 'Voice AI Calling Agent Bridge', 'Visual Kanban Sales Pipeline', 'Instant WhatsApp Meeting Booking'],
    result: 'Doubles sales team closing efficiency by ensuring closers only spend time talking to qualified, high-intent prospects.',
    resultBadge: 'Pre-Screened Sales Calls',
    image: {
      id: 'ai-crm-saas',
      description: 'AI Sales CRM & Lead Intelligence',
      imageUrl: '/pot/ai.png',
      imageHint: 'ai sales crm dashboard interface',
    },
  },
];

export const saasProducts = [
  {
    slug: 'marketing-automation',
    title: 'Marketing Automation SaaS',
    tagline: 'Multi-channel Campaign & Lead Nurturing Engine',
    description: 'Proprietary automated marketing engine designed to nurture leads, execute automated WhatsApp & email campaigns, and track ROI in real-time.',
    badge: 'Proprietary SaaS Product 1',
  },
  {
    slug: 'hrms-software',
    title: 'HRMS (Human Resource Management System)',
    tagline: 'Complete Workplace & Payroll Automation SaaS',
    description: 'Enterprise HR management platform for automated attendance, leave tracking, payroll processing, performance metrics, and onboarding.',
    badge: 'Proprietary SaaS Product 2',
  },
  {
    slug: 'ai-sales-crm',
    title: 'AI Sales CRM & Lead Intelligence',
    tagline: 'Predictive Lead Qualification & Revenue Engine',
    description: 'Smart CRM platform powered by predictive AI for real-time lead scoring, automated routing, and sales pipeline optimization.',
    badge: 'Proprietary SaaS Product 3',
  },
];

export const blogPosts = [
  {
    slug: 'top-5-tech-trends-2026',
    title: 'Top 5 Tech Trends to Watch in 2026',
    category: 'Web & App Trends',
    date: '2026-07-15',
    author: 'John Doe',
    image: findImage('blog-tech-trends'),
    content: `As we move further into the digital age, technology continues to evolve at an unprecedented pace. In 2026, several key trends are set to redefine industries and change how we interact with the world. First, the expansion of the Internet of Things (IoT) will connect everything from our homes to our cities, creating a seamless web of data and automation. Second, advancements in quantum computing will unlock new possibilities in fields like medicine and finance, solving problems previously thought unsolvable. Third, hyper-automation, powered by AI and machine learning, will streamline business processes on a massive scale, increasing efficiency and reducing human error. Fourth, the metaverse will mature from a niche concept to a more integrated part of our digital lives, offering new platforms for work, socializing, and entertainment. Finally, the focus on sustainable technology will grow, with innovations aimed at reducing the environmental impact of our digital footprint. Staying ahead of these trends is crucial for any business looking to thrive.`,
  },
  {
    slug: 'ai-in-business-a-game-changer',
    title: 'AI in Business: More Than Just a Buzzword',
    category: 'AI & Automation',
    date: '2026-06-28',
    author: 'Jane Smith',
    image: findImage('blog-ai-business'),
    content: `Artificial Intelligence (AI) has transitioned from a futuristic concept to a practical tool that is reshaping the business landscape. Its impact is felt across all sectors, from automating mundane tasks to providing deep, data-driven insights. One of the most significant applications of AI is in customer service, where chatbots and virtual assistants offer 24/7 support, improving customer satisfaction and freeing up human agents for more complex issues. In marketing, AI algorithms analyze consumer behavior to deliver personalized experiences and predict future trends, leading to more effective campaigns. Furthermore, AI is revolutionizing supply chain management by optimizing logistics, predicting demand, and identifying potential disruptions before they occur. The key to successfully integrating AI is to identify specific business challenges that it can solve, rather than adopting it for technology's sake. Businesses that strategically leverage AI will gain a significant competitive advantage.`,
  },
  {
    slug: 'crafting-effective-marketing-strategies',
    title: 'The Art of Crafting Marketing Strategies That Convert',
    category: 'Digital & Performance Marketing',
    date: '2026-05-10',
    author: 'Alex Johnson',
    image: findImage('blog-marketing-strategies'),
    content: `In a crowded digital marketplace, a well-crafted marketing strategy is what separates successful brands from the rest. The foundation of any effective strategy is a deep understanding of the target audience. This involves creating detailed buyer personas based on demographics, psychographics, and behavior. Once you know who you're talking to, the next step is to define your unique value proposition (UVP). What makes your product or service different and better than the competition? This UVP should be at the core of all your messaging. A multi-channel approach is also essential. Relying on a single channel is risky; a mix of SEO, content marketing, social media, and paid advertising creates a more resilient and far-reaching strategy. Finally, every strategy must be measurable. Set clear Key Performance Indicators (KPIs) and use analytics tools to track your progress, allowing you to iterate and optimize your campaigns for better results over time.`,
  },
];

export const industries = [
  { name: 'Startups', icon: Rocket },
  { name: 'E-commerce', icon: Briefcase },
  { name: 'Education', icon: Users },
  { name: 'Healthcare', icon: Users },
  { name: 'Finance', icon: LineChart },
  { name: 'Real Estate', icon: Briefcase },
  { name: 'Manufacturing', icon: Cpu },
  { name: 'Agencies', icon: Users },
];

export const footerLinks = {
  quick: [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/works', label: 'Portfolio' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/case-studies', label: 'Case Studies' },
  ],
  company: [
    { href: '/insides', label: 'Insights' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms & Conditions' },
  ],
};
