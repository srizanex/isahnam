export interface AppProduct {
  id: string;
  name: string;
  logoText: string;
  logoBg: string;
  logoTextColor: string;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  badge?: string;
  badgeColor?: string;
  imageUrl: string;
  categories: string[]; // 'finance', 'school', 'ai'
  buttons: {
    primary: { text: string; action: string; style: 'white' | 'dark' | 'blue' | 'outline' };
    secondary?: { text: string; action: string; style: 'white' | 'dark' | 'blue' | 'outline' | 'text-white' | 'text-black' };
  };
}

export interface PlanItem {
  id: string;
  name: string;
  originalPrice?: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  ctaText: string;
  secondaryCtaText?: string;
  features: string[];
  recommended?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl: string;
  cardImage: string;
  cardBg: string;
}

export const appProducts: AppProduct[] = [
  {
    id: 'finance-suite',
    name: 'Isahnam Finance',
    logoText: 'Fn',
    logoBg: 'bg-[#002B49]',
    logoTextColor: 'text-[#00E5FF]',
    title: 'Secure fiscal ledgers & corporate wealth SaaS.',
    description: 'Empower your operations with real-time balance sheets, custom billing cycles, automated tax filings, and deep audit-logging.',
    bgColor: 'bg-[#0E0E0E]',
    textColor: 'text-white',
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80',
    categories: ['finance'],
    buttons: {
      primary: { text: 'Free Demo', action: 'demo-finance', style: 'white' },
      secondary: { text: 'Learn More', action: 'learn-finance', style: 'outline' }
    }
  },
  {
    id: 'banking-core',
    name: 'Isahnam Banking',
    logoText: 'Bk',
    logoBg: 'bg-[#000F3A]',
    logoTextColor: 'text-[#5C8DFF]',
    title: 'High-throughput secure transactional pipelines.',
    description: 'Bespoke central bank solutions, payment gateway integration, digital wallets, and strict PCI-DSS compliant secure vaults.',
    bgColor: 'bg-[#1473E6]',
    textColor: 'text-white',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    categories: ['finance'],
    buttons: {
      primary: { text: 'Request Pilot', action: 'pilot-banking', style: 'dark' },
      secondary: { text: 'Developer Docs', action: 'docs-banking', style: 'blue' }
    }
  },
  {
    id: 'school-portal',
    name: 'Isahnam School',
    logoText: 'Sc',
    logoBg: 'bg-[#022C22]',
    logoTextColor: 'text-[#34D399]',
    title: 'Automated student portals & LMS ecosystems.',
    description: 'All-in-one educational ERP system governing remote admissions, grading indices, schedules, and virtual classrooms.',
    bgColor: 'bg-[#94A3B8]/30',
    textColor: 'text-gray-900',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80',
    categories: ['school'],
    buttons: {
      primary: { text: 'Free Trial', action: 'trial-school', style: 'dark' },
      secondary: { text: 'School Case Studies', action: 'case-school', style: 'outline' }
    }
  },
  {
    id: 'ai-development',
    name: 'Isahnam AI Dev',
    logoText: 'Ai',
    logoBg: 'bg-[#2E1065]',
    logoTextColor: 'text-[#D8B4FE]',
    title: 'Custom AI agents & neural fine-tuned LLMs.',
    description: 'Deploy bespoke transformer pipelines, cognitive support assistants, automated trading logic, and smart enterprise workflows.',
    bgColor: 'bg-[#000B29]',
    textColor: 'text-white',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    categories: ['ai'],
    buttons: {
      primary: { text: 'Consult Expert', action: 'consult-ai', style: 'outline' }
    }
  },
  {
    id: 'saas-core',
    name: 'Isahnam SaaS Core',
    logoText: 'Ex',
    logoBg: 'bg-[#1A1A1A]',
    logoTextColor: 'text-[#FBBF24]',
    title: 'The unified control plane for custom SaaS applications.',
    description: 'Integrate and orchestrate your entire digital landscape with single sign-on (SSO), live metric telemetry, and sandboxed developer APIs.',
    bgColor: 'bg-black',
    textColor: 'text-white',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    categories: ['finance', 'school', 'ai'],
    buttons: {
      primary: { text: 'View Ecosystem', action: 'view-ecosystem', style: 'outline' }
    }
  }
];

export const pricingPlans: Record<string, PlanItem[]> = {
  individuals: [
    {
      id: 'single-saas',
      name: 'Single SaaS Engine',
      price: '₹14,999.00',
      period: 'mo base subscription',
      description: 'Get fully-managed access to any single core Isahnam module (Finance, Banking, School ERP, or AI Assistant) with standard cloud architecture.',
      ctaText: 'Deploy Now',
      features: [
        'A single custom SaaS engine of your choice',
        '25,000 monthly transactional operations/API queries',
        'Standard compliance certificates & SSL keys',
        '100 GB dedicated secure databases storage'
      ]
    },
    {
      id: 'creative-cloud-pro', // keeps ID same to avoid breaking code logic
      name: 'Isahnam Enterprise Pro',
      originalPrice: '₹2,49,999.00/mo',
      price: '₹99,999.00',
      period: 'mo enterprise suite',
      description: 'The complete digital transformation package. Get all core engines (Finance, Core Banking, School ERP, and custom generative AI models) deployed under a high-fidelity isolated container stack. Save over 60% for the first year with introductory rate, then ₹2,49,999.00/mo after that.',
      badge: '60% OFF FIRST YEAR',
      badgeColor: 'bg-blue-600 text-white',
      ctaText: 'Deploy Enterprise Suite',
      secondaryCtaText: 'Schedule Demo',
      features: [
        'Full catalog of all Isahnam engines (Finance, Banking, School ERP, AI)',
        'Unlimited balance transactions & ledger records',
        '10 bespoke conversational or analytical AI agents with fine-tuned logic',
        'Corporate source code ownership transfer options',
        'CI/CD hotfix pipeline access and sandbox testing portals',
        'Dedicated 24/7 Site Reliability Engineer (SRE), SLA guarantees, and 1 TB high-performance cloud databases'
      ],
      recommended: true
    }
  ],
  students: [
    {
      id: 'student-single',
      name: 'Institutional Starter',
      price: '₹29,999.00',
      period: 'mo per campus',
      description: 'Our entry-level school ERP tailored for smaller academic branches to digitize reports, admissions, and attendance.',
      ctaText: 'Get Quote',
      features: [
        'Core student information system and records',
        'Up to 1,000 concurrent student profile logins',
        'Standard cloud-hosted teacher portals',
        '50 GB cloud-managed secure storage'
      ]
    },
    {
      id: 'student-all-apps',
      name: 'Campus Enterprise LMS',
      originalPrice: '₹1,49,999.00/mo',
      price: '₹59,999.00',
      period: 'mo per campus',
      description: 'Empower students and educators with the full power of Isahnam School ERP and integrated AI grading and virtual classes. Save over 60% with institutional subsidies.',
      badge: '60% Institutional Subsidy',
      badgeColor: 'bg-indigo-600 text-white',
      ctaText: 'Deploy Campus Suite',
      secondaryCtaText: 'Free Trial',
      features: [
        'Complete school ecosystem including LMS, Admissions, HR, Financials, and Classrooms',
        'AI grader assistance to automate student feedback loop',
        'Parent portal app, customizable dashboards, and live schedule engines',
        '1 TB pooled cloud storage with automatic daily remote backups'
      ],
      recommended: true
    }
  ],
  business: [
    {
      id: 'business-single',
      name: 'Fintech Dev Sandbox',
      price: '₹79,000.00',
      period: 'mo per platform license',
      description: 'Establish custom banking interfaces with sandbox ledgers, open-banking sandboxes, and secure testing portals for your engineers.',
      ctaText: 'Acquire License',
      features: [
        'Full sandboxed banking API with synthetic data simulation',
        'Comprehensive webhook support, mock payment gateways, and ledger queries',
        'Expert dev support during integration phases',
        '500 GB sandbox storage'
      ]
    },
    {
      id: 'business-all',
      name: 'Isahnam Corporate Core',
      price: '₹2,49,000.00',
      period: 'mo custom rate',
      description: 'Enterprise-grade cloud deployment integrating custom banking mainframes, automated AI models, and custom ERP workflows with full SOC2 compliance.',
      badge: 'High Compliance Suite',
      badgeColor: 'bg-emerald-600 text-white',
      ctaText: 'Initiate Onboarding',
      secondaryCtaText: 'Request Demo',
      features: [
        'Full production-ready custom FinTech, Core Banking, and AI stacks',
        'Custom white-label dashboards, domain mappings, and iOS/Android app wrappers',
        '24/7 SOC2 compliance auditing, hardware keys authentication (MFA)',
        'Unlimited cloud storage with high scalability, redundant cluster backups'
      ],
      recommended: true
    }
  ]
};

export const perksList = {
  column1: {
    title: 'Customizable API & SDKs',
    items: [
      { name: 'Developer Sandbox', url: '#', desc: 'to prototype ledgers and school pipelines' },
      { name: 'Isahnam SDKs', url: '#', desc: '— TypeScript, Python, and Go developer integrations' },
      { name: 'API Docs', url: '#', desc: '— 1,000+ endpoints with deep mock test capabilities' }
    ]
  },
  column2: {
    title: 'High-Performance SRE',
    items: [
      { name: 'Multi-Region Clusters', url: '#', desc: '— Absolute zero downtime with automated failovers' },
      { name: 'Hotfix Deployments', url: '#', desc: 'to roll out security certificates and custom scripts in minutes' },
      { name: 'SOC2 & PCI-DSS Compliance', url: '#', desc: 'built-in to our default server instances' }
    ]
  },
  column3: {
    title: 'Professional Onboarding',
    items: [
      { name: 'Isahnam Experts', url: '#', desc: '— 1-on-1 architecture consultants and code reviewers' },
      { name: 'Status Telemetry', url: '#', desc: '— High-fidelity cloud health monitors' },
      { name: 'Customer Support', url: '#', desc: '— Fast 15-minute response times for critical bugs' }
    ]
  }
};

export const testimonials: TestimonialItem[] = [
  {
    id: 'nisha',
    quote: '"We consolidated our banking API pipelines and retail finance gateways into Isahnam Finance. Moving between transaction ledgers and deep analytic reports has boosted our operations by 40%."',
    author: 'Nisha Droch',
    role: 'Chief Technology Officer, PayVance Labs',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    cardImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=500&q=80',
    cardBg: 'bg-[#FAB900]'
  },
  {
    id: 'marcus',
    quote: '"Isahnam School ERP completely automated our admissions paperwork and student tracking. The integrated virtual classes and online LMS reduced parent support tickets by 60%."',
    author: 'Marcus Vance',
    role: 'Superintendent, Heritage Group of Schools',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    cardImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80',
    cardBg: 'bg-[#9333EA]'
  },
  {
    id: 'sarah',
    quote: '"With Isahnam AI Dev, we built a fine-tuned LLM reasoning loop that scans banking audit logs for compliance risks. It saves our compliance officers weeks of manual verification work."',
    author: 'Sarah Chen',
    role: 'Director of Compliance, Apex Horizon Banking',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    cardImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=500&q=80',
    cardBg: 'bg-[#E11D48]'
  }
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is Isahnam?',
    answer: 'Isahnam is an elite custom Web Application and SaaS Development Company. We specialize in building and managing high-performance, secure digital software tailored for Fintech & Finance engines, Core Banking pipelines, School & LMS portals, and custom generative AI models.'
  },
  {
    id: 'faq-2',
    question: 'How does Isahnam pricing work?',
    answer: 'Pricing is model-driven based on your tier. Single SaaS engines start at ₹14,999/mo. Our premium Isahnam Enterprise Pro suite (including Finance, Banking, School, and AI Dev engines) is available under an introductory discount of ₹99,999/mo (over 60% off the standard corporate rate of ₹2,49,999/mo) for the first year. Business sandboxes and subsidized academic plans are also available.'
  },
  {
    id: 'faq-3',
    question: 'Are there any trial options for school or banking packages?',
    answer: 'Yes! We offer 14-day fully isolated sandbox environments for school LMS portals, core ledger tools, and custom AI agents. Your engineering and administrative teams can test workloads, run trial imports, and evaluate API latencies before onboarding.'
  },
  {
    id: 'faq-4',
    question: 'Can we migrate our legacy financial ledgers or school records?',
    answer: 'Absolutely. Isahnam provides customized data ETL pipelines. Our specialized SRE team handles legacy Excel/SQL migrations into your newly spun Isahnam school database or financial ledger instances, ensuring zero data loss and full schema validation.'
  },
  {
    id: 'faq-5',
    question: 'How secure are the Isahnam banking and finance ledgers?',
    answer: 'Security is our foundational pillar. All banking modules run inside highly isolated VPC containers, backed by full transaction encryption (AES-256), continuous threat monitoring, regular SOC2 compliance reports, and PCI-DSS verified configurations.'
  },
  {
    id: 'faq-6',
    question: 'Can we buy out or transfer source-code ownership?',
    answer: 'Yes. Isahnam offers custom licensing plans. On our Corporate and Enterprise Pro tiers, clients can acquire source-code buyout options, transferring intellectual property and system control entirely to your inner organizational sovereignty.'
  },
  {
    id: 'faq-7',
    question: 'How do custom AI agents integrate with our systems?',
    answer: 'Our AI agents are built to run as dedicated API microservices or natively within your existing portals. They can query your secure databases directly (using custom access control lists) to generate compliance audit files, write automatic homework reviews, or interact with bank customers via real-time webhooks.'
  }
];
