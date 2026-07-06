/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Play, 
  Pause, 
  Globe, 
  ArrowLeft, 
  ArrowRight, 
  Menu, 
  X, 
  ShoppingCart, 
  Sparkles, 
  Search, 
  Bell, 
  Grid,
  Info,
  ExternalLink,
  Laptop,
  CheckCircle2,
  Trash2,
  Bookmark,
  TrendingUp,
  Database,
  Users,
  Cpu,
  Layers,
  Settings,
  Terminal,
  Wallet,
  BookOpen,
  Map as MapIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AIChatBox from './components/AIChatBox';
import WhatsAppBookingModal from './components/WhatsAppBookingModal';
import DashboardSimulator from './components/DashboardSimulator';
import { 
  appProducts, 
  pricingPlans, 
  perksList, 
  testimonials, 
  faqs,
  AppProduct,
  PlanItem
} from './data/adobeData';

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Tab states
  const [activeCategory, setActiveCategory] = useState<'all' | 'finance' | 'school' | 'ai'>('all');
  const [activePricingAudience, setActivePricingAudience] = useState<'individuals' | 'students' | 'business'>('individuals');
  
  // Testimonial index
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isTestimonialAutoplay, setIsTestimonialAutoplay] = useState(true);
  
  // Accordion state
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  
  // Checkout Drawer / Action Modal
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PlanItem | null>(null);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkoutQuantity, setCheckoutQuantity] = useState(1);

  // WhatsApp Booking Modal States
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPlanName, setBookingPlanName] = useState('Isahnam Pro Suite');
  const [bookingActionContext, setBookingActionContext] = useState('Consultation & Demo');

  // Dedicated Project Dashboard States
  const [isDemoDashboardOpen, setIsDemoDashboardOpen] = useState(false);
  const [selectedDemoProject, setSelectedDemoProject] = useState<'wealth' | 'pulse' | 'learn' | 'codex' | 'logistics'>('wealth');
  const [standaloneProject, setStandaloneProject] = useState<'wealth' | 'pulse' | 'learn' | 'codex' | 'logistics' | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const proj = params.get('project') as any;
    if (proj && ['wealth', 'pulse', 'learn', 'codex', 'logistics'].includes(proj)) {
      setStandaloneProject(proj);
    }
  }, []);

  // Hero Play/Pause Animation State
  const [heroArtPlaying, setHeroArtPlaying] = useState(true);

  // Sandbox Simulator state
  const [sandboxMode, setSandboxMode] = useState<'finance' | 'school' | 'ai' | 'analytics'>('finance');
  const [tickerLogs, setTickerLogs] = useState<string[]>([
    "System initialized. Core ledger connected.",
    "Database cluster status: Optimal (Ping 12ms)",
    "Secure vault verified: SSL AES-256 compliant"
  ]);

  // Feed simulation timer
  useEffect(() => {
    if (!heroArtPlaying) return;
    const interval = setInterval(() => {
      const logsMap = {
        finance: [
          `Payment of ₹${(Math.random() * 50000 + 5000).toFixed(2)} processed securely.`,
          "API call: POST /api/v1/ledger/sync - Success (210)",
          "Audit trail generated for compliance officer.",
          "MFA token requested & validated on server cluster #3."
        ],
        school: [
          `Student ID #${Math.floor(Math.random() * 8000 + 1000)} logged into student LMS.`,
          "LMS virtual classroom assigned for batch 2026-B.",
          "AI auto-grader: grading index updated.",
          "Admissions registrar portal database synchronized."
        ],
        ai: [
          "AI prompt received: 'Evaluate compliance risk ledger'.",
          "Fine-tuning progress: loss value decreased to 0.08.",
          "AI Agent: Scanning database tables for anomalies.",
          "Vector search indexing completed in 44ms."
        ],
        analytics: [
          `CPU cluster load: ${(Math.random() * 20 + 15).toFixed(1)}% (Nominal)`,
          `SLA response time: ${Math.floor(Math.random() * 8 + 4)}ms`,
          `SOC2 compliance scan: 100% verified secure.`,
          "Failover backup cluster heartbeat validated."
        ]
      };
      const activeLogs = logsMap[sandboxMode];
      const randomLog = activeLogs[Math.floor(Math.random() * activeLogs.length)];
      setTickerLogs((prev) => [randomLog, prev[0], prev[1]].slice(0, 4));
    }, 3500);
    return () => clearInterval(interval);
  }, [heroArtPlaying, sandboxMode]);

  // Testimonial autoplay timer
  useEffect(() => {
    if (!isTestimonialAutoplay) return;
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isTestimonialAutoplay]);

  // Handle accordion toggle
  const toggleFaq = (id: string) => {
    setExpandedFaqId(prev => (prev === id ? null : id));
  };

  // Helper to open checkout
  const initiateCheckout = (plan: PlanItem) => {
    setBookingPlanName(plan.name);
    setBookingActionContext(plan.ctaText || 'Consultation & Demo');
    setIsBookingModalOpen(true);
  };

  // Filter apps based on category
  const filteredApps = activeCategory === 'all' 
    ? appProducts 
    : appProducts.filter(app => app.categories.includes(activeCategory));

  if (standaloneProject) {
    return (
      <DashboardSimulator
        isOpen={true}
        onClose={() => {
          window.location.href = window.location.origin + window.location.pathname;
        }}
        projectKey={standaloneProject}
        isStandalone={true}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-white selection:text-black relative overflow-x-hidden">
      
      {/* Flutter-style Dynamic Ambient Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          className="absolute top-[5%] left-[-15%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-blue-600/10 to-indigo-600/10 blur-[140px]"
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-[30%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-purple-600/10 to-indigo-600/10 blur-[130px]"
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 50, -50, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute bottom-[20%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-blue-500/5 to-emerald-500/5 blur-[120px]"
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* 1. TOP PROMO BANNER */}
      <div className="bg-zinc-950 text-zinc-400 border-b border-white/10 py-3 px-4 text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2.5 text-center transition-all duration-300 relative z-50">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0"></span>
        <span className="tracking-widest">SAVE 60% ON ISAHNAM ENTERPRISE PRO DEV FOR THE FIRST YEAR.</span>
        <button 
          onClick={() => {
            const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro');
            if (plan) initiateCheckout(plan);
          }}
          className="underline font-black text-white hover:text-blue-400 transition-colors focus:outline-none"
        >
          Deploy today
        </button>
      </div>

      {/* 2. GLOBAL ADOBE HEADER & NAVIGATION */}
      <header className="border-b border-white/10 sticky top-0 bg-black/90 backdrop-blur-xl z-40 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
          
          {/* Logo and Main Nav links */}
          <div className="flex items-center gap-8">
            {/* Styled Isahnam Logo */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="flex items-center gap-2.5 cursor-pointer group animate-fade-in"
              id="isahnam-logo-trigger"
            >
              <div className="relative w-8 h-8 bg-white flex items-center justify-center rounded-sm overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-105">
                <div className="absolute bottom-0 left-0 w-full h-full bg-black"></div>
                {/* Visual "I" secure slot visual cutout */}
                <div className="absolute w-[6px] h-[18px] bg-white bottom-1.5 rounded-xs"></div>
                <div className="absolute w-[3px] h-[3px] bg-blue-500 rounded-full top-2"></div>
              </div>
              <span className="font-black text-2xl text-white tracking-tighter uppercase font-sans hidden sm:inline">Isahnam</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <a href="#hero" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Enterprise Dev</a>
              <a href="#apps" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Explore Modules</a>
              <a href="#pricing" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Pricing & Plans</a>
              <a href="#perks" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Onboarding Perks</a>
              <a href="#testimonials" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Client Success</a>
              <a href="#faqs" className="hover:text-white transition-colors py-2 border-b-2 border-transparent hover:border-white">Support & FAQ</a>
            </nav>
          </div>

          {/* Header Action Controls */}
          <div className="flex items-center gap-4">
            {/* Search Input (Desktop Toggle) */}
            <div className="relative hidden md:flex items-center">
              <AnimatePresence>
                {searchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search Isahnam..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border border-white/15 rounded-xl py-1.5 px-4 text-xs bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-white mr-2"
                    autoFocus
                  />
                )}
              </AnimatePresence>
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Notification Bell */}
            <button className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors relative" title="Notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            </button>

            {/* Custom Grid Apps Launcher */}
            <button className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors hidden sm:block" title="Adobe Services">
              <Grid className="w-5 h-5" />
            </button>

            {/* Standard Primary Blue Button */}
            <button 
              onClick={() => {
                const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro');
                if (plan) initiateCheckout(plan);
              }}
              className="bg-white hover:bg-zinc-200 text-black font-black text-xs py-2 px-5 rounded-xl uppercase tracking-wider transition-all duration-200 transform active:scale-95 shadow-lg shadow-white/5"
              id="header-buy-now-btn"
            >
              Buy now
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-zinc-300 hover:text-white p-1 rounded-md"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-white/10 bg-black overflow-hidden shadow-inner"
            >
              <div className="px-6 py-5 flex flex-col gap-4 text-xs font-black uppercase tracking-widest text-zinc-400">
                <a 
                  href="#hero" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Creative Cloud Pro
                </a>
                <a 
                  href="#apps" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Explore Apps
                </a>
                <a 
                  href="#pricing" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Pricing & Plans
                </a>
                <a 
                  href="#perks" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Membership Perks
                </a>
                <a 
                  href="#testimonials" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Success Stories
                </a>
                <a 
                  href="#faqs" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-white transition-colors py-1"
                >
                  Support & FAQ
                </a>

                {/* Mobile Search */}
                <div className="pt-3 border-t border-white/10 flex gap-2">
                  <input
                    type="text"
                    placeholder="Search Adobe apps..."
                    className="w-full border border-white/15 rounded-xl py-1.5 px-3 text-xs bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none"
                  />
                  <button className="bg-white text-black font-black px-4 rounded-xl text-xs hover:bg-zinc-200">
                    Go
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Breadcrumbs indicator below header */}
        <div className="bg-zinc-950 border-t border-b border-white/5 py-2.5 text-[10px] text-zinc-500 uppercase tracking-widest font-black">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="hover:text-white cursor-pointer transition-colors">Home</span>
              <span>/</span>
              <span className="text-zinc-300">Isahnam Enterprise Pro</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-zinc-400">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span>Special development rates available for new enterprises</span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. HERO HERO SECTION WITH DECORCTOR / GRAPHIC STACK */}
      <section id="hero" className="relative bg-black text-white py-20 md:py-32 overflow-hidden border-b border-white/10">
        
        {/* Background decorative elements - Glowing blue gradient bubble from the theme */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-blue-600/15 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[35%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              INTRODUCING ISAHNAM ENTERPRISE PRO
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] text-white uppercase"
            >
              SAVE 60% ON <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">
                CUSTOM SAAS.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl"
            >
              Get bespoke custom dashboards, core ledger banking API, school ERP systems, and integrated generative AI development under a high-fidelity scalable framework. New clients only. First year only.{' '}
              <a href="#pricing" className="underline text-white hover:text-blue-400 transition-colors">See terms</a>.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button 
                onClick={() => {
                  const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro');
                  if (plan) initiateCheckout(plan);
                }}
                className="bg-white hover:bg-zinc-200 text-black font-black px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-200 transform active:scale-95 shadow-xl shadow-white/5"
              >
                Deploy today
              </button>
              <button 
                onClick={() => {
                  const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro');
                  if (plan) initiateCheckout(plan);
                }}
                className="bg-transparent hover:bg-white/5 border border-white/15 text-white font-black px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-200 transform active:scale-95"
              >
                Schedule Demo
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-4 text-[10px] uppercase tracking-widest font-bold text-zinc-500 flex flex-wrap gap-2 items-center"
            >
              <span>See plans for</span>
              <a href="#pricing" onClick={() => setActivePricingAudience('students')} className="underline hover:text-white transition-colors text-zinc-400">educational institutes</a>
              <span>or</span>
              <a href="#pricing" onClick={() => setActivePricingAudience('business')} className="underline hover:text-white transition-colors text-zinc-400">high-growth startups</a>.
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="border-l border-white/20 pl-4 py-1 text-[10px] uppercase tracking-widest font-bold text-zinc-500"
            >
              Ecosystem concept by <span className="font-semibold text-zinc-300">Isahnam Labs</span>. Rendered with custom sandbox clusters.
            </motion.div>
          </div>

          {/* Right Custom Illustration Frame (Interactive SaaS Console Sandbox Simulator) */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="relative w-full max-w-[480px] aspect-square rounded-2xl p-[1.5px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 shadow-[0_0_40px_rgba(99,102,241,0.25)]">
              <motion.div 
                className="relative w-full h-full rounded-[15px] bg-zinc-950 p-4 overflow-hidden flex flex-col justify-between backdrop-blur-xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
              >
                {/* Top Bar with Simulator Header & Mode Selection Tabs */}
                <div className="space-y-3 z-20">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping shrink-0"></span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
                        Isahnam Sandbox Console v2.6
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span className="font-mono text-[8px] uppercase tracking-wider text-emerald-400">
                        LIVE SIMULATION
                      </span>
                    </div>
                  </div>
  
                  {/* Tabs to toggle sandbox mode */}
                  <div className="grid grid-cols-4 gap-1 p-0.5 bg-zinc-900/80 rounded-lg border border-white/5">
                    {(['finance', 'school', 'ai', 'analytics'] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setSandboxMode(mode)}
                        className={`py-1.5 rounded text-[8px] font-bold uppercase tracking-wider transition-all duration-300 ${
                          sandboxMode === mode
                            ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-black shadow-[0_0_12px_rgba(99,102,241,0.45)]'
                            : 'text-zinc-500 hover:text-white'
                        }`}
                      >
                        {mode === 'ai' ? 'GenAI' : mode}
                      </button>
                    ))}
                  </div>
                </div>

              {/* Central Dynamic Dashboard Content based on selected tab */}
              <div className="relative flex-1 my-3 bg-zinc-900/20 rounded-xl border border-white/5 p-4 overflow-hidden flex flex-col justify-center items-center z-10">
                
                {/* Visual background gradient accents */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-transparent pointer-events-none"></div>

                <AnimatePresence mode="wait">
                  {sandboxMode === 'finance' && (
                    <motion.div
                      key="finance-sand"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex flex-col justify-between space-y-2 text-center"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest block">
                          Total Secured Volume
                        </span>
                        <div className="text-2xl md:text-3xl font-mono font-black text-white tracking-tight flex items-center justify-center gap-1.5">
                          <span>₹4,82,912.50</span>
                          <span className="text-emerald-400 text-xs font-bold font-sans flex items-center">
                            ▲ +14.2%
                          </span>
                        </div>
                      </div>

                      {/* Micro visual ledger diagram */}
                      <div className="bg-zinc-950/80 border border-white/5 rounded-lg p-3 space-y-1.5 text-left font-mono text-[9px]">
                        <div className="flex justify-between border-b border-white/5 pb-1 text-zinc-500">
                          <span>API LEDGER NODE</span>
                          <span className="text-blue-400">ACTIVE</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Ledger Hash:</span>
                          <span className="text-white">sha256_b40a...</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Encryption:</span>
                          <span className="text-emerald-400 font-bold">AES-256-GCM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Audit Status:</span>
                          <span className="text-white">Clean Compliance</span>
                        </div>
                      </div>

                      {/* Beautiful Dynamic Micro SVG Chart */}
                      <div className="h-12 w-full flex items-end justify-between px-2 pt-1 border-t border-white/5">
                        <div className="w-[12%] bg-blue-500/20 hover:bg-blue-500 h-[20%] rounded transition-all duration-300" />
                        <div className="w-[12%] bg-blue-500/30 hover:bg-blue-500 h-[40%] rounded transition-all duration-300 animate-pulse" />
                        <div className="w-[12%] bg-blue-500/40 hover:bg-blue-500 h-[35%] rounded transition-all duration-300" />
                        <div className="w-[12%] bg-blue-500/50 hover:bg-blue-500 h-[65%] rounded transition-all duration-300" />
                        <div className="w-[12%] bg-blue-500/60 hover:bg-blue-500 h-[50%] rounded transition-all duration-300 animate-pulse" />
                        <div className="w-[12%] bg-blue-500/80 hover:bg-blue-500 h-[80%] rounded transition-all duration-300" />
                        <div className="w-[12%] bg-blue-500 hover:bg-blue-400 h-[100%] rounded transition-all duration-300" />
                      </div>
                    </motion.div>
                  )}

                  {sandboxMode === 'school' && (
                    <motion.div
                      key="school-sand"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex flex-col justify-between space-y-2"
                    >
                      <div className="text-center space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest block">
                          Academic Campus Hub
                        </span>
                        <div className="text-xl font-black text-white uppercase tracking-tight">
                          12,480 Active Profiles
                        </div>
                      </div>

                      {/* ERP Progress Bars */}
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] font-mono uppercase tracking-wider text-zinc-400">
                            <span>LMS Assignments Graded</span>
                            <span className="text-white font-bold">89%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-emerald-500" 
                              initial={{ width: 0 }}
                              animate={{ width: '89%' }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] font-mono uppercase tracking-wider text-zinc-400">
                            <span>Teacher Grading Submissions</span>
                            <span className="text-white font-bold">74%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-indigo-500" 
                              initial={{ width: 0 }}
                              animate={{ width: '74%' }}
                              transition={{ duration: 0.8, delay: 0.1 }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Mock Branch Grid */}
                      <div className="grid grid-cols-3 gap-2 text-center text-[8px] font-mono uppercase font-bold">
                        <div className="bg-zinc-950/80 p-2 rounded border border-white/5">
                          <span className="text-zinc-500 block">ADMISSIONS</span>
                          <span className="text-white font-black">940 New</span>
                        </div>
                        <div className="bg-zinc-950/80 p-2 rounded border border-white/5">
                          <span className="text-zinc-500 block">COURSES</span>
                          <span className="text-white font-black">182 Active</span>
                        </div>
                        <div className="bg-zinc-950/80 p-2 rounded border border-white/5">
                          <span className="text-zinc-500 block">ATTENDANCE</span>
                          <span className="text-emerald-400 font-black">98.2%</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {sandboxMode === 'ai' && (
                    <motion.div
                      key="ai-sand"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex flex-col justify-between space-y-2 text-left"
                    >
                      <div className="text-center space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest block">
                          Isahnam Cognitive Engine
                        </span>
                        <div className="text-xs font-mono text-purple-400 uppercase font-black tracking-widest text-center">
                          epoch_4_weights.bin
                        </div>
                      </div>

                      {/* Simulated Model Thinking Dialog */}
                      <div className="bg-zinc-950/80 p-3 rounded-lg border border-purple-500/10 space-y-2 flex-1 flex flex-col justify-between font-mono text-[9px] relative overflow-hidden">
                        <div className="space-y-1">
                          <div className="flex gap-1.5 items-center text-zinc-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
                            <span>USER PROMPT</span>
                          </div>
                          <p className="text-white font-bold italic">
                            "Check recent admissions and flag abnormal tuition transaction delays..."
                          </p>
                        </div>

                        <div className="border-t border-white/5 pt-1.5 space-y-1">
                          <div className="flex justify-between text-purple-400 font-bold">
                            <span>COGNITIVE AGENT</span>
                            <span className="animate-pulse">THINKING...</span>
                          </div>
                          <div className="text-zinc-400 leading-relaxed text-[8px]">
                            {heroArtPlaying ? (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                              >
                                Matching admissions log database with transaction UUID blocks in ledger index cluster... Found 0 delays.
                              </motion.span>
                            ) : (
                              <span>Execution paused. Press play to resume AI fine-tuning.</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {sandboxMode === 'analytics' && (
                    <motion.div
                      key="analytics-sand"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex flex-col justify-between space-y-2"
                    >
                      <div className="text-center space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest block">
                          SRE Infrastructure Telemetry
                        </span>
                        <div className="text-base font-black text-emerald-400 tracking-wide uppercase">
                          SLA Guarantee 99.99%
                        </div>
                      </div>

                      {/* Visual Server Nodes Grid */}
                      <div className="grid grid-cols-4 gap-2">
                        {Array.from({ length: 4 }).map((_, idx) => (
                          <div key={idx} className="bg-zinc-950/80 p-2 rounded border border-white/5 flex flex-col items-center justify-between">
                            <span className="font-mono text-[8px] text-zinc-500">NODE_0{idx+1}</span>
                            <div className="relative my-1 w-2.5 h-2.5">
                              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping"></span>
                              <span className="absolute inset-0 rounded-full bg-emerald-500"></span>
                            </div>
                            <span className="font-mono text-[7px] text-emerald-400 font-bold">OK</span>
                          </div>
                        ))}
                      </div>

                      {/* Performance Indicators */}
                      <div className="grid grid-cols-2 gap-2 text-left font-mono text-[8px] uppercase">
                        <div className="bg-zinc-950/60 p-2 rounded border border-white/5 flex justify-between items-center">
                          <span className="text-zinc-500">Cluster Latency:</span>
                          <span className="text-white font-bold">5.4ms</span>
                        </div>
                        <div className="bg-zinc-950/60 p-2 rounded border border-white/5 flex justify-between items-center">
                          <span className="text-zinc-500">Secure Backups:</span>
                          <span className="text-emerald-400 font-bold">Synced</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Real-time Ticker Feed at the Bottom */}
              <div className="z-20 bg-zinc-900/60 rounded-xl p-3 border border-white/5 space-y-2">
                <span className="text-[8px] font-black uppercase text-zinc-500 tracking-wider block border-b border-white/5 pb-1">
                  SECURE LIVE FEED
                </span>
                <div className="space-y-1 h-[60px] overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    {tickerLogs.map((log, index) => (
                      <motion.div
                        key={log + index}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.4 }}
                        className="font-mono text-[8.5px] leading-relaxed text-zinc-300 truncate flex items-center gap-1.5"
                      >
                        <span className="text-blue-500 font-black shrink-0">&gt;</span>
                        <span className="truncate">{log}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Play Pause Controls & Actions floating */}
              <div className="absolute top-12 right-6 z-30 flex items-center gap-1.5">
                <button 
                  onClick={() => setHeroArtPlaying(!heroArtPlaying)}
                  className="bg-white/10 hover:bg-white/20 active:scale-95 text-white p-1.5 rounded-lg backdrop-blur-sm transition-all duration-200 border border-white/10"
                  title={heroArtPlaying ? "Pause Simulation" : "Resume Simulation"}
                >
                  {heroArtPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
              </div>

            </motion.div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. APP CATEGORIES SECTION & PRODUCTS FILTER GRID */}
      <section id="apps" className="py-24 bg-[#0A0A0A] border-b border-white/10 text-white relative">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest font-bold text-zinc-400">
              ISAHNAM MODULAR KERNEL
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white">
              CUSTOM PLATFORMS. SECURE ENTERPRISE ENGINES.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Establish custom online core ledger accounts, orchestrate digital campus registration portals, and deploy automated risk-auditing AI models. With Isahnam, scale your technical infrastructure seamlessly.
            </p>
          </div>

          {/* Interactive Toggle Controls (Rounded Pills style from image) */}
          <div className="flex justify-center mb-8">
            <div className="bg-zinc-900 border border-white/10 p-1 rounded-full inline-flex items-center gap-1">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === 'all' 
                    ? 'bg-white text-black shadow-md' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveCategory('finance')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === 'finance' 
                    ? 'bg-white text-black shadow-md' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Finance & Banking
              </button>
              <button
                onClick={() => setActiveCategory('school')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === 'school' 
                    ? 'bg-white text-black shadow-md' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                School ERP
              </button>
              <button
                onClick={() => setActiveCategory('ai')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === 'ai' 
                    ? 'bg-white text-black shadow-md' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Custom AI Dev
              </button>
            </div>
          </div>

          <p className="text-center text-[10px] uppercase tracking-widest font-bold text-zinc-500 max-w-xl mx-auto mb-16 leading-relaxed">
            Deploy any web application or secure ledger with premium infrastructure, high compliance certificates, and expert 24/7 technical assistance.
          </p>

          {/* Apps Cards Staggered Animation Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredApps.map((product) => {
                // Determine layout rules (e.g. Finance Suite and Banking Core span larger columns if Overview)
                const isLargeCard = activeCategory === 'all' && (product.id === 'finance-suite' || product.id === 'banking-core');
                
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className={`rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_35px_rgba(99,102,241,0.2)] hover:scale-[1.015] transition-all duration-300 flex flex-col justify-between border border-white/10 bg-zinc-900/40 backdrop-blur-xl hover:border-indigo-500/50 group relative ${
                      isLargeCard ? 'md:col-span-1 lg:col-span-2' : ''
                    }`}
                  >
                    {/* Flutter-style subtle shining beam overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none z-10" />
                    
                    {/* Top Content Row */}
                    <div className="p-6 md:p-8 space-y-5">
                      {/* Logo and Label Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 ${product.logoBg} ${product.logoTextColor} flex items-center justify-center font-black rounded-xl text-lg shadow-sm font-mono`}>
                            {product.logoText}
                          </div>
                          <span className="font-black text-lg tracking-tight uppercase">
                            {product.name}
                          </span>
                        </div>
                        <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
                          {product.categories[0]}
                        </span>
                      </div>

                      {/* Title Message */}
                      <h3 className="text-xl md:text-2xl font-black tracking-tight uppercase leading-snug text-white">
                        {product.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-xs md:text-sm text-zinc-400 leading-relaxed max-w-lg">
                        {product.description}
                      </p>

                      {/* Interactive Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {/* Primary Button */}
                        <button
                          onClick={() => {
                            const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro') || pricingPlans.individuals[0];
                            initiateCheckout(plan);
                          }}
                          className="bg-white hover:bg-zinc-200 text-black font-black text-[10px] uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all duration-200 transform active:scale-95"
                        >
                          {product.buttons.primary.text}
                        </button>

                        {/* Optional Secondary Button */}
                        {product.buttons.secondary && (
                          <button
                            onClick={() => {
                              const plan = pricingPlans.individuals.find(p => p.id === 'creative-cloud-pro') || pricingPlans.individuals[0];
                              initiateCheckout(plan);
                            }}
                            className="bg-transparent hover:bg-white/5 border border-white/10 text-zinc-300 font-bold text-[10px] uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all duration-200 transform active:scale-95"
                          >
                            {product.buttons.secondary.text}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Image visual container */}
                    <div className="relative h-48 md:h-56 mt-auto overflow-hidden border-t border-white/10">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none"></div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Explore all products button */}
          <div className="flex justify-center mt-16">
            <button 
              onClick={() => {
                const element = document.getElementById('pricing');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border border-white/10 text-zinc-300 font-black hover:bg-white hover:text-black hover:border-white px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 transform active:scale-95 shadow-sm"
            >
              View all products
            </button>
          </div>

        </div>
      </section>

      {/* 5. PRICING & PLANS SECTION (Dynamic Tabs & Premium Highlight Card) */}
      <section id="pricing" className="py-24 bg-black border-b border-white/10 text-white relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest font-bold text-zinc-400">
              PRICING PLANS
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white">
              PICK A PLAN. START DEPLOYING.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Start with a single custom module or deploy the full Isahnam Suite.
            </p>
          </div>

          {/* Pricing Selector Tabs */}
          <div className="flex justify-center mb-16">
            <div className="bg-zinc-900 border border-white/10 p-1.5 rounded-full inline-flex items-center gap-1">
              <button
                onClick={() => setActivePricingAudience('individuals')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${
                  activePricingAudience === 'individuals'
                    ? 'bg-white text-black shadow-md'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Standard Developer
              </button>
              <button
                onClick={() => setActivePricingAudience('students')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${
                  activePricingAudience === 'students'
                    ? 'bg-white text-black shadow-md'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Academic Institutes
              </button>
              <button
                onClick={() => setActivePricingAudience('business')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${
                  activePricingAudience === 'business'
                    ? 'bg-white text-black shadow-md'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Enterprise Core
              </button>
            </div>
          </div>

          {/* Pricing cards wrapper */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            
            {pricingPlans[activePricingAudience].map((plan) => {
              const isCcPro = plan.id === 'creative-cloud-pro' || plan.id === 'student-all-apps' || plan.id === 'business-all';
              
              return (
                <div 
                  key={plan.id}
                  className={`rounded-2xl p-[1.5px] bg-gradient-to-tr transition-all duration-500 relative flex ${
                    isCcPro 
                      ? 'from-blue-500 via-indigo-500 to-purple-600 shadow-[0_0_40px_rgba(99,102,241,0.25)] hover:shadow-[0_0_55px_rgba(99,102,241,0.35)] scale-[1.01]' 
                      : 'from-white/15 to-white/5 hover:from-white/30 hover:to-white/10 shadow-xl'
                  }`}
                >
                  <div className="rounded-[15px] p-6 md:p-8 bg-zinc-950/95 w-full flex flex-col justify-between backdrop-blur-xl relative overflow-hidden">
                    {/* Shining animation layer inside card */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                  {/* Highlight Ribbon */}
                  {plan.badge && (
                    <div className="absolute top-0 right-6 transform -translate-y-1/2">
                      <span className="text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md bg-white text-black">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Core Info Block */}
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase block">
                        {isCcPro ? 'Unified Engine Suite' : 'Single Dedicated Engine'}
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-white mt-1 uppercase tracking-tight">
                        {plan.name}
                      </h3>
                    </div>

                    {/* Price details */}
                    <div className="py-2 border-b border-white/10">
                      {plan.originalPrice && (
                        <div className="text-xs text-red-400 line-through font-bold mb-0.5">
                          {plan.originalPrice}
                        </div>
                      )}
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                          {plan.price}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                          / {plan.period}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-3">
                        {plan.description}
                      </p>
                    </div>

                    {/* Secure Transaction padlock */}
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Lock className="w-3.5 h-3.5 text-blue-400" />
                      <span>Secure transaction</span>
                    </div>

                    {/* Action buttons inside pricing */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => initiateCheckout(plan)}
                        className={`font-black text-xs py-3.5 px-6 rounded-xl transition-all duration-200 transform active:scale-95 shadow-sm flex-1 text-center uppercase tracking-wider ${
                          isCcPro
                            ? 'bg-white text-black hover:bg-zinc-200'
                            : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                        }`}
                      >
                        {plan.ctaText}
                      </button>

                      {plan.secondaryCtaText && (
                        <button
                          onClick={() => initiateCheckout(plan)}
                          className="bg-transparent hover:bg-white/5 border border-white/10 text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all duration-200 uppercase tracking-wider text-center"
                        >
                          {plan.secondaryCtaText}
                        </button>
                      )}
                    </div>

                    {/* Feature list */}
                    <div className="pt-4 space-y-3.5">
                      <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                        See what's included:
                      </span>
                      <ul className="space-y-2.5">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-300 leading-relaxed">
                            <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  </div>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* 6. PERKS AND MEMBERSHIP DETAILS LIST */}
      <section id="perks" className="py-24 bg-black border-b border-white/10 text-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest font-bold text-zinc-400">
              EXCLUSIVE BENEFITS
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white">
              MORE THAN MODERN SOURCE CODE.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Onboarding features include multi-region failovers, developer sandboxes, and dedicated 24/7 technical assistance.
            </p>
          </div>

          {/* Grid of 3 categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            
            {/* Column 1 */}
            <div className="space-y-6">
              <h3 className="font-black text-lg text-white border-b border-white/10 pb-4 uppercase tracking-tight">
                {perksList.column1.title}
              </h3>
              <ul className="space-y-4">
                {perksList.column1.items.map((item, idx) => (
                  <li key={idx} className="text-xs md:text-sm text-zinc-400 leading-relaxed space-y-1">
                    <div>
                      <a href={item.url} className="text-white hover:text-blue-400 transition-colors font-black uppercase tracking-wider text-[10px] underline">
                        {item.name}
                      </a>
                    </div>
                    <div>{item.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div className="space-y-6">
              <h3 className="font-black text-lg text-white border-b border-white/10 pb-4 uppercase tracking-tight">
                {perksList.column2.title}
              </h3>
              <ul className="space-y-4">
                {perksList.column2.items.map((item, idx) => (
                  <li key={idx} className="text-xs md:text-sm text-zinc-400 leading-relaxed space-y-1">
                    <div>
                      <a href={item.url} className="text-white hover:text-blue-400 transition-colors font-black uppercase tracking-wider text-[10px] underline">
                        {item.name}
                      </a>
                    </div>
                    <div>{item.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="space-y-6">
              <h3 className="font-black text-lg text-white border-b border-white/10 pb-4 uppercase tracking-tight">
                {perksList.column3.title}
              </h3>
              <ul className="space-y-4">
                {perksList.column3.items.map((item, idx) => (
                  <li key={idx} className="text-xs md:text-sm text-zinc-400 leading-relaxed space-y-1">
                    <div>
                      <a href={item.url} className="text-white hover:text-blue-400 transition-colors font-black uppercase tracking-wider text-[10px] underline">
                        {item.name}
                      </a>
                    </div>
                    <div>{item.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 7. TESTIMONIAL CAROUSEL SECTION */}
      <section id="testimonials" className="py-24 bg-black border-b border-white/10 text-white relative">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase block">Customer Success</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white">
              REAL PEOPLE. REAL RESULTS.
            </h2>
          </div>

          {/* Carousel Showcase */}
          <div className="relative overflow-hidden rounded-3xl p-[1.5px] bg-gradient-to-tr from-blue-500/30 via-indigo-500/25 to-purple-500/30 shadow-[0_0_35px_rgba(99,102,241,0.15)]">
            <div className="relative overflow-hidden rounded-[22px] bg-zinc-950">
              <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[420px]"
              >
                {/* Left Visual Banner Column */}
                <div className={`md:col-span-5 relative flex items-center justify-center p-8 ${testimonials[testimonialIndex].cardBg}`}>
                  {/* Unsplash beautiful placeholder illustrating creative works */}
                  <img
                    src={testimonials[testimonialIndex].cardImage}
                    alt="Creative Showcase"
                    referrerPolicy="no-referrer"
                    className="w-full h-full max-h-[280px] object-cover rounded-2xl shadow-lg border border-white/20"
                  />
                  
                  {/* Floating Creator Avatar */}
                  <div className="absolute bottom-[-24px] left-1/2 transform -translate-x-1/2 md:-translate-x-0 md:left-8">
                    <div className="w-16 h-16 rounded-full border-4 border-zinc-950 overflow-hidden shadow-xl">
                      <img
                        src={testimonials[testimonialIndex].avatarUrl}
                        alt={testimonials[testimonialIndex].author}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Text Column */}
                <div className="md:col-span-7 bg-zinc-950 text-white p-8 md:p-12 flex flex-col justify-center space-y-6 pt-16 md:pt-12 border-l border-white/10">
                  <span className="text-blue-500 font-mono text-4xl font-black leading-none">“</span>
                  
                  <blockquote className="text-base md:text-lg leading-relaxed text-zinc-100 font-medium">
                    {testimonials[testimonialIndex].quote}
                  </blockquote>

                  <div>
                    <cite className="not-italic block font-black text-base uppercase text-white tracking-tight">
                      {testimonials[testimonialIndex].author}
                    </cite>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 block mt-1">
                      {testimonials[testimonialIndex].role}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
            </div>
          </div>

          {/* Carousel Arrows and Page Dots */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={() => {
                setIsTestimonialAutoplay(false);
                setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
              }}
              className="p-3 bg-zinc-900 hover:bg-zinc-800 active:scale-95 text-white rounded-full transition-all duration-200 border border-white/10"
              title="Previous Success Story"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Indicators */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsTestimonialAutoplay(false);
                    setTestimonialIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    testimonialIndex === idx 
                      ? 'w-6 bg-white' 
                      : 'w-2 bg-zinc-700 hover:bg-zinc-600'
                  }`}
                  title={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                setIsTestimonialAutoplay(false);
                setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
              }}
              className="p-3 bg-zinc-900 hover:bg-zinc-800 active:scale-95 text-white rounded-full transition-all duration-200 border border-white/10"
              title="Next Success Story"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>



      {/* 9. FAQ ACCORDION SECTION */}
      <section id="faqs" className="py-24 bg-black border-b border-white/10 text-white relative">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest font-bold text-zinc-400">
              HAVE QUESTIONS?
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white">
              QUESTIONS? WE HAVE ANSWERS.
            </h2>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
              Click on any FAQ below to toggle details.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              
              return (
                <div 
                  key={faq.id}
                  className="bg-zinc-900/30 rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-200"
                >
                  {/* Collapsed Header Trigger */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-black uppercase text-[10px] md:text-xs tracking-widest text-white transition-colors hover:text-blue-400 focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 rounded-full bg-zinc-850 text-zinc-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {/* Expanded Answer Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-zinc-400 leading-relaxed border-t border-white/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. DETAILED MULTI-COLUMN FOOTER */}
      <footer className="bg-black text-zinc-400 border-t border-white/10">
        
        {/* Main Sitemap columns */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-white/10">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Individuals & Small Biz
            </h4>
            <ul className="space-y-2 text-[11px] text-zinc-500">
              <li><a href="#pricing" className="hover:text-white transition-colors">Isahnam Suite</a></li>
              <li><a href="#apps" className="hover:text-white transition-colors">FinTech & Core Ledger</a></li>
              <li><a href="#apps" className="hover:text-white transition-colors">Core Banking Engines</a></li>
              <li><a href="#apps" className="hover:text-white transition-colors">School & ERP Management</a></li>
              <li><a href="#apps" className="hover:text-white transition-colors">Custom Enterprise AI</a></li>
              <li><a href="#apps" className="hover:text-white transition-colors">Cloud Orchestration</a></li>
              <li><a href="#perks" className="hover:text-white transition-colors">SaaS Sandboxes</a></li>
              <li><a href="#perks" className="hover:text-white transition-colors">Developer SDKs</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">View all modules</a></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Large Business
            </h4>
            <ul className="space-y-2 text-[11px] text-zinc-500">
              <li><a href="#pricing" className="hover:text-white transition-colors">Automated balance sheets</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Transaction safety gates</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Unified educational portals</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">High-concurrency clusters</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">SLA guarantees</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">View documentation</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Organisations
            </h4>
            <ul className="space-y-2 text-[11px] text-zinc-500">
              <li><a href="#pricing" className="hover:text-white transition-colors">Schools & LMS</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Fintech Startups</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Central Banks & SRE</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Support
            </h4>
            <ul className="space-y-2 text-[11px] text-zinc-500">
              <li><a href="#faqs" className="hover:text-white transition-colors">Help Centre</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">Download and install</a></li>
              <li><a href="#perks" className="hover:text-white transition-colors">Isahnam Community</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">Isahnam Tutorials</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Enterprise support</a></li>
            </ul>
          </div>

          {/* Col 5 */}
          <div className="space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Isahnam
            </h4>
            <ul className="space-y-2 text-[11px] text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">Log into account</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Newsroom</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trust Centre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Isahnam for All</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Isahnam Blog</a></li>
            </ul>
          </div>

        </div>

        {/* Featured Products horizontal link list */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-[10px] text-zinc-500 flex flex-wrap gap-x-6 gap-y-2 border-b border-white/10 items-center">
          <span className="font-black text-white uppercase tracking-wider">Featured:</span>
          <a href="#apps" className="hover:text-white transition-colors uppercase tracking-widest font-bold">Isahnam Finance</a>
          <a href="#apps" className="hover:text-white transition-colors uppercase tracking-widest font-bold">Isahnam Banking</a>
          <a href="#apps" className="hover:text-white transition-colors uppercase tracking-widest font-bold">Isahnam School</a>
          <a href="#apps" className="hover:text-white transition-colors uppercase tracking-widest font-bold">Isahnam AI Dev</a>
        </div>

        {/* Bottom bar copyrights, region selectors, and links */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
          
          {/* Left Block */}
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
            <button className="flex items-center gap-1.5 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Globe className="w-3.5 h-3.5" />
              <span>Change region</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <span className="normal-case text-zinc-600">Copyright © 2026 Isahnam. All rights reserved.</span>
          </div>

          {/* Social Icons Mock */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>

          {/* Right Policies block */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 justify-center md:justify-end text-zinc-600 normal-case font-normal text-[11px]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition-colors">Cookie preferences</a>
          </div>

        </div>

      </footer>

      {/* 10. PREMIUM CHECKOUT / SUBSCRIPTION DRAWER */}
      <AnimatePresence>
        {selectedPlanForCheckout && (
          <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden" id="checkout-drawer-panel">
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlanForCheckout(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Slide-out Panel body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg h-full bg-zinc-950 text-white shadow-2xl flex flex-col justify-between z-10 border-l border-white/10"
            >
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900">
                <div className="flex items-center gap-2">
                  <div className="relative w-6 h-6 bg-white flex items-center justify-center rounded-sm overflow-hidden">
                    <div className="absolute w-[4px] h-[12px] bg-black bottom-1.5 rounded-xs"></div>
                  </div>
                  <span className="font-black text-xs uppercase tracking-widest text-white">Isahnam Secure Checkout</span>
                </div>
                <button
                  onClick={() => setSelectedPlanForCheckout(null)}
                  className="p-1.5 rounded-full hover:bg-zinc-850 text-zinc-400 hover:text-white transition-all"
                  title="Close checkout panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Main Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Checkout flow state builder */}
                {!checkoutComplete ? (
                  <>
                    <div className="bg-blue-950/40 border border-blue-500/20 p-4 rounded-xl flex gap-3 text-blue-300">
                      <div className="p-1 bg-blue-500 rounded-full text-black shrink-0 h-6 w-6 flex items-center justify-center">
                        <Check className="w-4 h-4 text-black font-bold" />
                      </div>
                      <div className="text-[11px] leading-relaxed">
                        <span className="font-black uppercase tracking-wider block mb-0.5">INSTANT PROMO ACTIVATED</span>
                        You are purchasing this plan under Isahnam's first-year introductory incentive tier.
                      </div>
                    </div>

                    <div className="space-y-4">
                      <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider block">Your Order Selection</span>
                      
                      <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/10 relative">
                        {/* Highlight Ribbon */}
                        {selectedPlanForCheckout.badge && (
                          <span className="absolute top-3 right-3 text-[9px] font-black uppercase tracking-widest bg-white text-black px-2 py-0.5 rounded">
                            PROMO
                          </span>
                        )}

                        <div className="space-y-1">
                          <h4 className="font-black text-white text-sm uppercase tracking-tight">{selectedPlanForCheckout.name}</h4>
                          <p className="text-xs text-zinc-400">{selectedPlanForCheckout.description}</p>
                        </div>

                        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg font-black text-white">{selectedPlanForCheckout.price}</span>
                            <span className="text-[10px] text-zinc-500 uppercase font-bold">/ {selectedPlanForCheckout.period}</span>
                          </div>

                          {/* Quantity selector */}
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Licenses:</span>
                            <div className="flex items-center border border-white/10 rounded-md overflow-hidden bg-zinc-950">
                              <button 
                                onClick={() => setCheckoutQuantity(prev => Math.max(1, prev - 1))}
                                className="px-2.5 py-1 hover:bg-zinc-900 text-xs text-zinc-400 border-r border-white/10 font-black"
                              >
                                -
                              </button>
                              <span className="px-3 py-1 text-xs text-white font-black">{checkoutQuantity}</span>
                              <button 
                                onClick={() => setCheckoutQuantity(prev => prev + 1)}
                                className="px-2.5 py-1 hover:bg-zinc-900 text-xs text-zinc-400 border-l border-white/10 font-black"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Order summary table */}
                    <div className="space-y-3 pt-2">
                      <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider block">Summary breakdown</span>
                      <div className="space-y-2 text-xs md:text-sm">
                        <div className="flex justify-between text-zinc-400">
                          <span>Base subscription rate ({checkoutQuantity}x)</span>
                          <span className="font-mono text-white">
                            ₹{(parseFloat(selectedPlanForCheckout.price.replace(/[^\d.]/g, '')) * checkoutQuantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-zinc-400">
                          <span>Estimated GST (18.00% included)</span>
                          <span className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">INCLUDED</span>
                        </div>
                        {couponApplied && (
                          <div className="flex justify-between text-blue-400 font-black text-xs uppercase tracking-wider">
                            <span>Promo Discount (Extra 5% off)</span>
                            <span className="font-mono">-₹{(parseFloat(selectedPlanForCheckout.price.replace(/[^\d.]/g, '')) * checkoutQuantity * 0.05).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                          </div>
                        )}
                        <hr className="border-white/10 my-1" />
                        <div className="flex justify-between text-white font-black text-base uppercase tracking-tight">
                          <span>Grand Total (incl. Taxes)</span>
                          <span className="font-mono text-white">
                            ₹{(
                              parseFloat(selectedPlanForCheckout.price.replace(/[^\d.]/g, '')) * 
                              checkoutQuantity * 
                              (couponApplied ? 0.95 : 1)
                            ).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Coupon action box */}
                    <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/10 space-y-2">
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-wider block">Have an Isahnam Coupon/ID?</span>
                      {!couponApplied ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. ISAHNAM60"
                            className="w-full border border-white/10 rounded-lg py-2 px-3 text-xs uppercase focus:outline-none focus:ring-1 focus:ring-blue-500 bg-zinc-950 font-mono text-white"
                          />
                          <button
                            onClick={() => setCouponApplied(true)}
                            className="bg-white hover:bg-zinc-200 text-black px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shrink-0"
                          >
                            Apply
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between text-xs text-blue-400 bg-blue-950/40 p-2.5 rounded-lg border border-blue-500/20">
                          <span className="font-bold uppercase tracking-wider text-[10px]">ISAHNAM60 APPLIED SUCCESS</span>
                          <button 
                            onClick={() => setCouponApplied(false)}
                            className="text-zinc-500 hover:text-white font-bold text-[10px] uppercase tracking-widest"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Mock payment disclaimer card */}
                    <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/10 space-y-2.5">
                      <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider block">Payment Credentials</span>
                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Cardholder Name"
                          defaultValue="Surya Bharti"
                          className="w-full border border-white/10 rounded-lg py-2 px-3 text-xs bg-zinc-950 text-white focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="Card Number"
                            defaultValue="•••• •••• •••• 4242"
                            disabled
                            className="col-span-2 border border-white/10 rounded-lg py-2 px-3 text-xs bg-zinc-900 text-zinc-500 cursor-not-allowed"
                          />
                          <input
                            type="text"
                            placeholder="CVV"
                            defaultValue="•••"
                            disabled
                            className="border border-white/10 rounded-lg py-2 px-3 text-xs bg-zinc-900 text-zinc-500 text-center cursor-not-allowed"
                          />
                        </div>
                      </div>
                      <p className="text-[10px] text-zinc-500 leading-relaxed normal-case">
                        This is an elegant sandbox demo representation. Complete visual simulation with safe transactional rules. Clicking checkout will simulate an authorization success.
                      </p>
                    </div>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-blue-950 text-blue-400 rounded-full flex items-center justify-center mx-auto text-4xl shadow-md border border-blue-500/20 font-bold">
                      ✓
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">Congratulations!</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mx-auto normal-case">
                        Your subscription for <span className="font-bold text-white">{selectedPlanForCheckout.name}</span> has been provisioned successfully to <span className="font-medium text-blue-400 underline">bhartisurya734@gmail.com</span>.
                      </p>
                    </div>

                    <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/10 text-xs space-y-2 max-w-sm mx-auto uppercase tracking-widest font-bold">
                      <div className="flex justify-between">
                        <span className="text-zinc-500 text-[10px]">Order ID:</span>
                        <span className="font-mono text-white">ISM-9871696-788</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500 text-[10px]">Total Charged:</span>
                        <span className="font-mono text-blue-400">
                          ₹{(
                            parseFloat(selectedPlanForCheckout.price.replace(/[^\d.]/g, '')) * 
                            checkoutQuantity * 
                            (couponApplied ? 0.95 : 1)
                          ).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500 text-[10px]">Status:</span>
                        <span className="text-blue-400">Active / Live</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto normal-case">
                      Check your email for the detailed receipt. Go ahead, open the cloud dashboard to configure your new custom SaaS containers.
                    </p>
                  </motion.div>
                )}

              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 border-t border-white/10 bg-zinc-900">
                {!checkoutComplete ? (
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setCheckoutComplete(true)}
                      className="w-full bg-white hover:bg-zinc-200 text-black font-black text-xs py-4 rounded-xl transition-all duration-200 transform active:scale-95 shadow-lg flex items-center justify-center gap-2 uppercase tracking-widest"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Complete secure checkout</span>
                    </button>
                    <button
                      onClick={() => setSelectedPlanForCheckout(null)}
                      className="w-full text-center text-[10px] text-zinc-500 hover:text-white font-black py-1.5 transition-colors uppercase tracking-widest"
                    >
                      Cancel transaction
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedPlanForCheckout(null)}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-black text-xs py-4 rounded-xl transition-all duration-200 text-center uppercase tracking-widest"
                  >
                    Done & Return
                  </button>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Interactive Gemini AI Chatbox */}
      <AIChatBox />

      {/* WhatsApp Lead Generation & Booking Modal */}
      <WhatsAppBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        planName={bookingPlanName}
        actionContext={bookingActionContext}
      />

      {/* Dedicated Standalone Project Dashboard Simulators */}
      <DashboardSimulator
        isOpen={isDemoDashboardOpen}
        onClose={() => setIsDemoDashboardOpen(false)}
        projectKey={selectedDemoProject}
      />

    </div>
  );
}
