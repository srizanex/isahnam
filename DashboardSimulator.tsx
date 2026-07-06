import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Shield, CreditCard, ArrowUpRight, ArrowDownLeft, Send, 
  Cpu, HardDrive, RefreshCw, Layers, Sliders, Play, 
  BookOpen, Award, CheckCircle, FileText, SendHorizontal,
  Map, Navigation, Compass, Truck, Radio, Zap, Sparkles,
  TrendingUp, Wallet, DollarSign, Terminal as TerminalIcon
} from 'lucide-react';

interface DashboardSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  projectKey: 'wealth' | 'pulse' | 'learn' | 'codex' | 'logistics';
  isStandalone?: boolean;
}

export default function DashboardSimulator({ isOpen, onClose, projectKey, isStandalone = false }: DashboardSimulatorProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'settings' | 'logs'>('overview');

  // 1. ISAHNAM WEALTH STATES
  const [balance, setBalance] = useState(148290.45);
  const [transferAmount, setTransferAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [transactions, setTransactions] = useState([
    { id: 'tx-1', type: 'incoming', title: 'Staking Rewards', amount: 1450.00, date: 'Just now', category: 'Vault' },
    { id: 'tx-2', type: 'outgoing', title: 'AWS Cloud Cost', amount: -2480.00, date: '2 hours ago', category: 'Infrastructure' },
    { id: 'tx-3', type: 'incoming', title: 'Enterprise Invoicing', amount: 18500.00, date: '1 day ago', category: 'Payment Gateway' },
  ]);
  const [vaultLocked, setVaultLocked] = useState(true);
  const [isProcessingTx, setIsProcessingTx] = useState(false);

  // 2. ISAHNAM PULSE STATES
  const [podCount, setPodCount] = useState(8);
  const [cpuUsage, setCpuUsage] = useState(42);
  const [memoryUsage, setMemoryUsage] = useState(68);
  const [serverStatus, setServerStatus] = useState<'healthy' | 'warning' | 'rebooting'>('healthy');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'SYSTEM: Cluster initialized successfully.',
    'KUBE: Spawning 8 controller pods on US-East-1.',
    'METRIC: Network latency optimized to 11ms.',
    'DB: Multi-write replica synchronized (0ms delay).'
  ]);
  const [isRebooting, setIsRebooting] = useState(false);

  // 3. ISAHNAM LEARN STATES
  const [gpa, setGpa] = useState(3.85);
  const [progress, setProgress] = useState(72);
  const [selectedCourse, setSelectedCourse] = useState('AI Integration & Prompting');
  const [submittedTasks, setSubmittedTasks] = useState<string[]>([]);
  const [submissionName, setSubmissionName] = useState('');
  const [courses, setCourses] = useState([
    { code: 'CS-402', name: 'AI Integration & Prompting', progress: 85, grade: 'A' },
    { code: 'MATH-301', name: 'Advanced Calculus', progress: 60, grade: 'B+' },
    { code: 'PHY-405', name: 'Quantum Cryptography', progress: 70, grade: 'A-' }
  ]);

  // 4. ISAHNAM CODEX STATES
  const [promptInput, setPromptInput] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [selectedModel, setSelectedModel] = useState('Gemini 3.5 Flash (Default)');
  const [aiResponse, setAiResponse] = useState<string>('Ready to synthesize tokens. Enter a prompt above and click "Sumbit Prompt" to trigger real-time generation.');
  const [isGenerating, setIsGenerating] = useState(false);

  // 5. ISAHNAM LOGISTICS STATES
  const [activeVehicle, setActiveVehicle] = useState('Vehicle #104 (Drone)');
  const [fleetSpeed, setFleetSpeed] = useState(65);
  const [vehicles, setVehicles] = useState([
    { id: 'V-104', name: 'Vehicle #104 (Drone)', speed: 82, load: '95%', eta: '4 min', status: 'In Route', lat: 30, lng: 40 },
    { id: 'V-208', name: 'Vehicle #208 (Autonomous Truck)', speed: 55, load: '40%', eta: '18 min', status: 'Optimized', lat: 50, lng: 80 },
    { id: 'V-312', name: 'Vehicle #312 (Cargo Van)', speed: 0, load: '0%', eta: 'Delivered', status: 'Idle', lat: 70, lng: 120 }
  ]);
  const [optimizationActive, setOptimizationActive] = useState(false);

  // General effects
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle Transfer
  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || !recipient) return;
    const amountNum = parseFloat(transferAmount);
    if (isNaN(amountNum) || amountNum <= 0) return;

    setIsProcessingTx(true);
    setTimeout(() => {
      setBalance(prev => prev - amountNum);
      setTransactions(prev => [
        {
          id: Math.random().toString(),
          type: 'outgoing',
          title: `Transfer to ${recipient}`,
          amount: -amountNum,
          date: 'Just now',
          category: 'Secure Outflow'
        },
        ...prev
      ]);
      setTransferAmount('');
      setRecipient('');
      setIsProcessingTx(false);
    }, 1200);
  };

  // Handle Pod count scale updates CPU / Memory
  useEffect(() => {
    if (projectKey === 'pulse') {
      const cpuBase = 15;
      const memBase = 35;
      setCpuUsage(Math.min(98, Math.max(10, Math.floor(cpuBase + (podCount * 4) + Math.random() * 8))));
      setMemoryUsage(Math.min(95, Math.max(20, Math.floor(memBase + (podCount * 3.5) + Math.random() * 5))));
    }
  }, [podCount, projectKey]);

  // Handle Pulse Server Reboot
  const triggerReboot = () => {
    setIsRebooting(true);
    setServerStatus('rebooting');
    setTerminalLogs(prev => [...prev, 'SYSTEM: Graceful shutdown initiated...', 'SYSTEM: Restarting microservices...']);
    setTimeout(() => {
      setIsRebooting(false);
      setServerStatus('healthy');
      setTerminalLogs(prev => [
        ...prev, 
        'SYSTEM: All containers scaled back online.', 
        `SYSTEM: Healthy check verified for ${podCount} active nodes.`
      ]);
    }, 2500);
  };

  // Handle Submit Task LMS
  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionName.trim()) return;

    const task = submissionName.trim();
    setSubmittedTasks(prev => [...prev, task]);
    setSubmissionName('');
    setProgress(prev => Math.min(100, prev + 8));
    setGpa(prev => Math.min(4.0, parseFloat((prev + 0.03).toFixed(2))));

    // Update individual courses as well
    setCourses(prev => prev.map(c => {
      if (c.name === selectedCourse) {
        return { ...c, progress: Math.min(100, c.progress + 10) };
      }
      return c;
    }));
  };

  // Handle Prompt Sandbox with simulated streaming response or custom answers
  const runPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || isGenerating) return;

    setIsGenerating(true);
    setAiResponse('Connecting to Isahnam Transformer Pipeline v4... Generating tokens...\n');
    
    // Simulate real stream feel
    let baseText = "";
    if (promptInput.toLowerCase().includes('hello') || promptInput.toLowerCase().includes('hi')) {
      baseText = "Hello! I am Isahnam Codex AI. 🌌 I am designed to process enterprise logic with full transformer capabilities. How can I optimize your automated workflow streams today?";
    } else if (promptInput.toLowerCase().includes('code') || promptInput.toLowerCase().includes('program')) {
      baseText = "```typescript\n// Optimized Cloud Run Microservice\nexport async function handleRequest(req: Request): Promise<Response> {\n  const metrics = await gatherTelemetry();\n  return Response.json({ status: \"optimized\", latency: \"1.2ms\", pods: 8 });\n}\n```";
    } else {
      baseText = `Analysis Complete. \n\nPrompt received: "${promptInput}"\n\nTemperature: ${temperature}\nTokens evaluated: 142 tokens\n\nIsahnam pipeline suggests scaling Kubernetes pods to ${podCount} nodes and optimizing database replica delay (0ms) to maximize performance.`;
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i < baseText.length) {
        setAiResponse(prev => prev + baseText.charAt(i));
        i++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 15);
  };

  // Handle Fleet Routing Optimization
  const optimizeFleet = () => {
    setOptimizationActive(true);
    setTimeout(() => {
      setFleetSpeed(74);
      setVehicles(prev => prev.map(v => {
        if (v.status === 'In Route') return { ...v, status: 'Optimized', speed: 90, eta: '2.5 min' };
        if (v.status === 'Idle') return { ...v, speed: 0, status: 'Standby' };
        return v;
      }));
      setOptimizationActive(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[120] flex items-center justify-center p-0 ${isStandalone ? '' : 'md:p-6 bg-black/95 backdrop-blur-xl'} overflow-hidden font-sans`}>
      
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[150px] animate-pulse" />
      </div>

      {/* Stands Alone Flutter Web Window Container */}
      <div className={`relative w-full h-full ${isStandalone ? 'md:h-screen md:rounded-none md:border-none' : 'md:max-w-7xl md:h-[90vh] md:rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(99,102,241,0.25)]'} bg-zinc-950 flex flex-col overflow-hidden z-10`}>
        
        {/* Top Window Titlebar */}
        <div className="px-6 py-4 bg-zinc-900 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer" onClick={onClose} />
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors" />
              <span className="w-3.5 h-3.5 rounded-full bg-green-500 hover:bg-green-600 transition-colors" />
            </div>
            <div className="h-4 w-[1px] bg-white/20 mx-1" />
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
              <span className="font-mono text-xs uppercase tracking-widest font-black text-white">
                ISAHNAM INTERACTIVE DESKTOP CONSOLE v4.0.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-block font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              Environment: Production-Sandbox
            </span>
            <button 
              onClick={onClose}
              className="text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-wider flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> {isStandalone ? 'Back to Homepage' : 'Close App'}
            </button>
          </div>
        </div>

        {/* Inner Standalone Workspace Wrapper */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Navigation Rails - Simulating Beautiful Tabbed Structure */}
          <div className="w-16 md:w-56 bg-zinc-900/60 border-r border-white/10 flex flex-col justify-between p-3 md:p-4 shrink-0">
            <div className="space-y-6">
              <div className="hidden md:block py-2">
                <p className="text-[10px] uppercase tracking-widest font-black text-indigo-400">ACTIVE DIRECTORY</p>
                <h4 className="text-sm font-bold text-white tracking-tight mt-0.5">
                  {projectKey === 'wealth' && 'Isahnam Wealth'}
                  {projectKey === 'pulse' && 'Isahnam Pulse'}
                  {projectKey === 'learn' && 'Isahnam Academy'}
                  {projectKey === 'codex' && 'Isahnam Codex'}
                  {projectKey === 'logistics' && 'Isahnam Logistics'}
                </h4>
              </div>

              {/* Navigation Menu Links */}
              <nav className="space-y-1.5">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'overview'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">Control Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'settings'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Sliders className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">Simulator Controls</span>
                </button>

                <button
                  onClick={() => setActiveTab('logs')}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'logs'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <TerminalIcon className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">Dynamic Telemetry</span>
                </button>
              </nav>
            </div>

            {/* Quick Profile Segment */}
            <div className="bg-white/5 rounded-xl p-2.5 flex items-center gap-2.5 border border-white/5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-black font-black text-xs font-mono shrink-0">
                SB
              </div>
              <div className="hidden md:block overflow-hidden">
                <h5 className="text-[10px] font-black uppercase text-white truncate">Suraj Bharti</h5>
                <p className="text-[8px] font-mono text-zinc-500 truncate">Administrator</p>
              </div>
            </div>
          </div>

          {/* Right Main Dynamic Dashboard Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-zinc-950 flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6 flex-1"
                >
                  {/* PROJECT 1: ISAHNAM WEALTH NEOPLANET DOCK */}
                  {projectKey === 'wealth' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Neon Balance Widget */}
                        <div className="relative overflow-hidden rounded-2xl p-[1.5px] bg-gradient-to-tr from-emerald-400 via-teal-500 to-blue-500 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                          <div className="rounded-[15px] bg-zinc-950 p-6 flex flex-col justify-between h-full relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 blur-3xl pointer-events-none" />
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Liquid Vault Balance</span>
                              <Wallet className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div className="mt-4">
                              <h2 className="text-3xl font-black text-white font-mono tracking-tight">
                                ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </h2>
                              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1 font-mono">
                                <TrendingUp className="w-3.5 h-3.5" /> +14.2% daily staking yield
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Staking Vault Guard Panel */}
                        <div className="relative overflow-hidden rounded-2xl p-[1.5px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 shadow-md">
                          <div className="rounded-[15px] bg-zinc-950 p-6 flex flex-col justify-between h-full">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Liquid Protection Vault</span>
                              <Shield className={`w-5 h-5 ${vaultLocked ? 'text-indigo-400' : 'text-red-400 animate-pulse'}`} />
                            </div>
                            <div className="my-4">
                              <h4 className="text-sm font-bold text-white tracking-tight">High-Yield Liquidity Locked</h4>
                              <p className="text-[11px] text-zinc-400 mt-1">Staked inside secure multi-sig smart contracts.</p>
                            </div>
                            <button
                              onClick={() => setVaultLocked(!vaultLocked)}
                              className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                                vaultLocked 
                                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20' 
                                  : 'bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/20'
                              }`}
                            >
                              {vaultLocked ? '🔒 UNLOCK FOR WITHDRAWAL' : '🔓 LOCK LIQUID VAULT'}
                            </button>
                          </div>
                        </div>

                        {/* Quick Card Details */}
                        <div className="relative overflow-hidden rounded-2xl p-[1.5px] bg-gradient-to-tr from-zinc-800 to-zinc-700">
                          <div className="rounded-[15px] bg-zinc-950 p-6 flex flex-col justify-between h-full">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Virtual Corporate Debit</span>
                              <CreditCard className="w-5 h-5 text-zinc-400" />
                            </div>
                            <div className="my-4 space-y-1">
                              <p className="text-zinc-500 text-[10px] font-mono tracking-widest">ISAHNAM CARD</p>
                              <h4 className="text-sm font-bold text-white tracking-widest font-mono">•••• •••• •••• 9420</h4>
                            </div>
                            <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono">
                              <span>EXPIRES: 12/28</span>
                              <span>CVV: 820</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Interactive Transfer Area and Activity list */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* Interactive Funds Transfer Panel */}
                        <div className="lg:col-span-5 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 relative">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest mb-4 flex items-center gap-2">
                            <ArrowUpRight className="w-4 h-4 text-emerald-400" /> TRANSFER ASSETS
                          </h4>
                          <form onSubmit={handleTransfer} className="space-y-4">
                            <div className="space-y-1.5">
                              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Recipient Wallet Address</label>
                              <input 
                                type="text"
                                required
                                placeholder="e.g. 0x6203...9420"
                                value={recipient}
                                onChange={(e) => setRecipient(e.target.value)}
                                className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Transfer Amount ($)</label>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-xs">$</span>
                                <input 
                                  type="number"
                                  required
                                  placeholder="e.g. 5000"
                                  value={transferAmount}
                                  onChange={(e) => setTransferAmount(e.target.value)}
                                  className="w-full bg-zinc-950 border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                                />
                              </div>
                            </div>
                            <button
                              type="submit"
                              disabled={isProcessingTx || vaultLocked}
                              className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                vaultLocked
                                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5'
                                  : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40'
                              }`}
                            >
                              {isProcessingTx ? 'Processing Staking...' : vaultLocked ? '🔒 UNLOCK VAULT TO INITIATE' : '🚀 INITIATE SECURE TRANSFER'}
                            </button>
                          </form>
                        </div>

                        {/* Recent Transactions List */}
                        <div className="lg:col-span-7 bg-zinc-900/30 border border-white/10 rounded-2xl p-6">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest mb-4">RECENT REAL-TIME ACTIVITY</h4>
                          <div className="space-y-3">
                            {transactions.map((tx) => (
                              <div key={tx.id} className="flex items-center justify-between p-3 bg-zinc-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-all">
                                <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-lg ${tx.type === 'incoming' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                    {tx.type === 'incoming' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-bold text-white">{tx.title}</h5>
                                    <span className="text-[9px] text-zinc-500 font-mono">{tx.date} • {tx.category}</span>
                                  </div>
                                </div>
                                <span className={`text-xs font-mono font-black ${tx.type === 'incoming' ? 'text-emerald-400' : 'text-zinc-300'}`}>
                                  {tx.type === 'incoming' ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* PROJECT 2: ISAHNAM PULSE KUBERNETES GATEWAY */}
                  {projectKey === 'pulse' && (
                    <div className="space-y-6">
                      
                      {/* Metric Widgets */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        
                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-2 h-full bg-blue-500" />
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Node Scale Factor</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">{podCount} / 32</h2>
                          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Docker Containers</p>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500" />
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">CPU Utilization</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">{cpuUsage}%</h2>
                          <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${cpuUsage}%` }} />
                          </div>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-2 h-full bg-purple-500" />
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Memory Allocation</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">{memoryUsage}%</h2>
                          <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="bg-purple-500 h-full transition-all duration-300" style={{ width: `${memoryUsage}%` }} />
                          </div>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">System Integrity</span>
                          <h2 className={`text-2xl font-black uppercase mt-2 ${serverStatus === 'healthy' ? 'text-emerald-400' : 'text-yellow-400 animate-pulse'}`}>
                            {serverStatus}
                          </h2>
                          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Active Status Check</p>
                        </div>

                      </div>

                      {/* Microservice control sliders */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* Interactive Scale control and Trigger actions */}
                        <div className="lg:col-span-5 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 space-y-6">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest">INFRASTRUCTURE SLIDER</h4>
                          
                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-xs font-bold">
                              <span className="text-zinc-400">Target Container Replication</span>
                              <span className="text-indigo-400 font-mono">{podCount} Pods</span>
                            </div>
                            <input 
                              type="range" 
                              min="2" 
                              max="32" 
                              value={podCount} 
                              onChange={(e) => setPodCount(parseInt(e.target.value))}
                              className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                            <p className="text-[9px] text-zinc-500 leading-relaxed">
                              Scaling pods dynamically allocates secure sandbox space. CPU and Memory allocation gauges respond instantly.
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/5 space-y-3">
                            <button
                              onClick={triggerReboot}
                              disabled={isRebooting}
                              className="w-full py-3 bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/20 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                            >
                              <RefreshCw className={`w-3.5 h-3.5 ${isRebooting ? 'animate-spin' : ''}`} />
                              {isRebooting ? 'REBOOTING WORKLOAD...' : 'TRIGGER MICROSERVICE REBOOT'}
                            </button>
                          </div>
                        </div>

                        {/* Kubernetes Pod status visual list / Terminal logs */}
                        <div className="lg:col-span-7 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                          <div>
                            <h4 className="text-sm font-black uppercase text-white tracking-widest mb-4">LIVE SYSTEM SHIELD LOGS</h4>
                            <div className="bg-black/80 rounded-xl border border-white/5 p-4 font-mono text-[10px] space-y-1.5 h-44 overflow-y-auto">
                              {terminalLogs.map((log, idx) => (
                                <p key={idx} className="text-zinc-400 truncate">
                                  <span className="text-indigo-400 font-black">❯</span> {log}
                                </p>
                              ))}
                              {isRebooting && (
                                <p className="text-yellow-400 animate-pulse">
                                  <span className="font-black">❯</span> [WARN] Microservice container downtime triggered. Restarting components...
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-[10px] text-zinc-500 mt-4 flex items-center justify-between">
                            <span>REPLICA DESCRIPTOR: ACTIVE</span>
                            <span>LATENCY: 11ms</span>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* PROJECT 3: ISAHNAM LEARN ACADEMY FOR STUDENT METRICS */}
                  {projectKey === 'learn' && (
                    <div className="space-y-6">
                      
                      {/* Metric Widgets */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between relative overflow-hidden">
                          <div>
                            <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Grade Point Average</span>
                            <h2 className="text-3xl font-black text-white mt-2 font-mono">{gpa} / 4.0</h2>
                            <p className="text-[10px] text-emerald-400 font-bold mt-1 uppercase tracking-wider">Top 5% of Class</p>
                          </div>
                          <Award className="w-12 h-12 text-indigo-400/30 shrink-0" />
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between relative overflow-hidden">
                          <div>
                            <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Total Curriculum Progress</span>
                            <h2 className="text-3xl font-black text-white mt-2 font-mono">{progress}%</h2>
                            <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">Estimated completion: 3 weeks</p>
                          </div>
                          <div className="w-10 h-10 rounded-full border-4 border-zinc-800 flex items-center justify-center font-mono text-[10px] font-bold">
                            {progress}
                          </div>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between relative overflow-hidden">
                          <div>
                            <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Submitted Portfolios</span>
                            <h2 className="text-3xl font-black text-white mt-2 font-mono">{submittedTasks.length} / 12</h2>
                            <p className="text-[10px] text-indigo-400 font-bold mt-1 uppercase tracking-wider">All reviewed securely</p>
                          </div>
                          <CheckCircle className="w-12 h-12 text-emerald-400/30 shrink-0" />
                        </div>

                      </div>

                      {/* Course lists and submissions */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* Course catalog roster */}
                        <div className="lg:col-span-7 bg-zinc-900/30 border border-white/10 rounded-2xl p-6">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest mb-4">ENROLLED ENTERPRISE ELECTIVES</h4>
                          <div className="space-y-4">
                            {courses.map((course) => (
                              <div 
                                key={course.code} 
                                onClick={() => setSelectedCourse(course.name)}
                                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                                  selectedCourse === course.name 
                                    ? 'bg-zinc-900 border-indigo-500 shadow-lg shadow-indigo-500/10' 
                                    : 'bg-zinc-950/50 border-white/5 hover:border-white/10'
                                }`}
                              >
                                <div className="flex justify-between items-center">
                                  <div>
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{course.code}</span>
                                    <h5 className="text-xs font-bold text-white mt-0.5">{course.name}</h5>
                                  </div>
                                  <span className="text-xs font-mono font-black text-indigo-400">{course.grade}</span>
                                </div>
                                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                                  <div className="bg-indigo-500 h-full transition-all" style={{ width: `${course.progress}%` }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Dynamic Submission Sandbox Box */}
                        <div className="lg:col-span-5 bg-zinc-900/30 border border-white/10 rounded-2xl p-6">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest mb-2">SUBMIT TERM ASSIGNMENT</h4>
                          <p className="text-[10px] text-zinc-400 mb-4">
                            Submitting work inside selected course: <strong className="text-indigo-400">{selectedCourse}</strong>
                          </p>

                          <form onSubmit={submitTask} className="space-y-4">
                            <div className="space-y-1.5">
                              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Assignment Title</label>
                              <input 
                                type="text"
                                required
                                placeholder="e.g. Transformers Neural Model Core Proposal"
                                value={submissionName}
                                onChange={(e) => setSubmissionName(e.target.value)}
                                className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                            <button
                              type="submit"
                              className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20 cursor-pointer"
                            >
                              <FileText className="w-4 h-4" /> UPLOAD & SAVE ASSIGNMENT
                            </button>
                          </form>

                          {submittedTasks.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                              <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Submitted Files Log</span>
                              <div className="space-y-1.5">
                                {submittedTasks.map((t, i) => (
                                  <div key={i} className="text-[10px] text-zinc-400 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    <span className="truncate">{t}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                      </div>

                    </div>
                  )}

                  {/* PROJECT 4: ISAHNAM CODEX - AI TRANSFORMER PLAYGROUND */}
                  {projectKey === 'codex' && (
                    <div className="space-y-6">
                      
                      {/* Sub header for playground options */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                        
                        {/* Prompt Engine Controls */}
                        <div className="md:col-span-4 bg-zinc-900/30 border border-white/10 rounded-2xl p-5 space-y-4">
                          <h4 className="text-xs font-black uppercase text-white tracking-widest">PROMPT CONFIGURATION</h4>
                          
                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Model Variant</label>
                            <select 
                              value={selectedModel}
                              onChange={(e) => setSelectedModel(e.target.value)}
                              className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                            >
                              <option>Gemini 3.5 Flash (Default)</option>
                              <option>Gemini 3.1 Pro (Complex Logic)</option>
                              <option>Isahnam Core Transformer v4</option>
                            </select>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-[10px] font-bold">
                              <span className="text-zinc-500 uppercase">Temperature</span>
                              <span className="text-indigo-400 font-mono">{temperature}</span>
                            </div>
                            <input 
                              type="range" 
                              min="0" 
                              max="1" 
                              step="0.1"
                              value={temperature} 
                              onChange={(e) => setTemperature(parseFloat(e.target.value))}
                              className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            />
                          </div>

                          <div className="pt-2">
                            <p className="text-[9px] text-zinc-500 leading-relaxed">
                              Configure hyperparameters for prompt synthesis. Higher temperatures promote extreme creative outputs.
                            </p>
                          </div>
                        </div>

                        {/* Interactive Playground Prompt Box */}
                        <div className="md:col-span-8 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                          <div className="space-y-4">
                            <h4 className="text-sm font-black uppercase text-white tracking-widest">COGNITIVE TRANSFORMER PLAYGROUND</h4>
                            
                            <form onSubmit={runPrompt} className="flex gap-2">
                              <input 
                                type="text"
                                required
                                placeholder="Enter a prompt, e.g. Write a cloud microservice configuration..."
                                value={promptInput}
                                onChange={(e) => setPromptInput(e.target.value)}
                                disabled={isGenerating}
                                className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                              />
                              <button
                                type="submit"
                                disabled={isGenerating || !promptInput.trim()}
                                className="px-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-1.5 shadow-lg shadow-indigo-500/20 cursor-pointer disabled:opacity-40"
                              >
                                {isGenerating ? 'GENERATING...' : 'SUBMIT PROMPT'}
                              </button>
                            </form>
                          </div>

                          <div className="mt-4 flex-1">
                            <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Pipeline Output Stream</span>
                            <div className="bg-black/80 rounded-xl border border-white/5 p-4 font-mono text-xs text-zinc-300 h-44 overflow-y-auto whitespace-pre-wrap leading-relaxed relative">
                              {isGenerating && (
                                <span className="absolute top-4 right-4 flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                </span>
                              )}
                              {aiResponse}
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* PROJECT 5: ISAHNAM LOGISTICS MAP AND SUPPLY RADAR */}
                  {projectKey === 'logistics' && (
                    <div className="space-y-6">
                      
                      {/* Metric Widgets */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        
                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Active Fleet</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">3 / 3 Vehicles</h2>
                          <p className="text-[10px] text-emerald-400 font-bold mt-1 uppercase tracking-wider">100% On-Radar</p>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Average Fleet Speed</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">{fleetSpeed} mph</h2>
                          <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">Dynamically Optimized</p>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">CO2 Offset Factor</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">14.2%</h2>
                          <p className="text-[10px] text-emerald-400 font-bold mt-1 uppercase tracking-wider">Green Corridor Enabled</p>
                        </div>

                        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Network Ping Latency</span>
                          <h2 className="text-3xl font-black text-white mt-2 font-mono">2ms</h2>
                          <p className="text-[10px] text-indigo-400 font-bold mt-1 uppercase tracking-wider">L5 Telemetry Links</p>
                        </div>

                      </div>

                      {/* Map and fleet tracker roster */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* Interactive Vector SVG Radar Map Grid */}
                        <div className="lg:col-span-7 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 flex flex-col justify-between relative">
                          <h4 className="text-sm font-black uppercase text-white tracking-widest mb-4">TACTICAL FLEET COMPASS RADAR</h4>
                          
                          <div className="relative w-full aspect-[16/9] rounded-xl border border-white/5 bg-black overflow-hidden flex items-center justify-center">
                            {/* SVG Beautiful Dynamic Tactical Grid overlay */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 225">
                              {/* Grid lines */}
                              <line x1="0" y1="112.5" x2="400" y2="112.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                              <line x1="200" y1="0" x2="200" y2="225" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                              <circle cx="200" cy="112.5" r="50" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
                              <circle cx="200" cy="112.5" r="100" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="1" />
                              
                              {/* Glowing vehicle paths */}
                              <line x1="30" y1="40" x2="200" y2="112.5" stroke="rgba(99,102,241,0.2)" strokeWidth="1" strokeDasharray="3 3" />
                              <line x1="50" y1="80" x2="200" y2="112.5" stroke="rgba(16,185,129,0.2)" strokeWidth="1" strokeDasharray="3 3" />

                              {/* Vehicles circles */}
                              {vehicles.map((v) => (
                                <g key={v.id}>
                                  <circle 
                                    cx={v.lat * 4} 
                                    cy={v.lng * 1.5} 
                                    r={activeVehicle === v.name ? "6" : "4"} 
                                    fill={v.status === 'Idle' ? '#9ca3af' : activeVehicle === v.name ? '#6366f1' : '#10b981'} 
                                    className="animate-pulse"
                                  />
                                  {activeVehicle === v.name && (
                                    <circle 
                                      cx={v.lat * 4} 
                                      cy={v.lng * 1.5} 
                                      r="12" 
                                      fill="none" 
                                      stroke="#6366f1" 
                                      strokeWidth="1.5" 
                                      className="animate-ping"
                                    />
                                  )}
                                </g>
                              ))}
                            </svg>

                            <div className="absolute bottom-4 left-4 font-mono text-[9px] text-zinc-500 uppercase tracking-wider space-y-0.5">
                              <p>ACTIVE TARGET: {activeVehicle}</p>
                              <p>LATITUDE COORDS: MULTI-CHANNEL TELEMETRY</p>
                            </div>
                          </div>
                        </div>

                        {/* Interactive fleet roster controls */}
                        <div className="lg:col-span-5 bg-zinc-900/30 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                          <div className="space-y-4">
                            <h4 className="text-sm font-black uppercase text-white tracking-widest">ACTIVE VEHICLES ROSTER</h4>
                            
                            <div className="space-y-2">
                              {vehicles.map((v) => (
                                <div 
                                  key={v.id}
                                  onClick={() => setActiveVehicle(v.name)}
                                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                                    activeVehicle === v.name 
                                      ? 'bg-zinc-900 border-indigo-500 shadow-lg shadow-indigo-500/10' 
                                      : 'bg-zinc-950/50 border-white/5 hover:border-white/10'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <Truck className={`w-4 h-4 ${activeVehicle === v.name ? 'text-indigo-400' : 'text-zinc-500'}`} />
                                    <div>
                                      <h5 className="text-xs font-bold text-white">{v.name}</h5>
                                      <span className="text-[9px] text-zinc-500 font-mono">ETA: {v.eta} • Cargo: {v.load}</span>
                                    </div>
                                  </div>
                                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                                    v.status === 'Idle' 
                                      ? 'bg-zinc-800 text-zinc-400' 
                                      : v.status === 'Optimized' 
                                      ? 'bg-emerald-500/10 text-emerald-400' 
                                      : 'bg-indigo-500/10 text-indigo-400'
                                  }`}>
                                    {v.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-white/5">
                            <button
                              onClick={optimizeFleet}
                              disabled={optimizationActive}
                              className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20 cursor-pointer"
                            >
                              <Zap className="w-3.5 h-3.5" /> {optimizationActive ? 'CALCULATING DYNAMIC ROUTE...' : 'OPTIMIZE SUPPLY ROUTES'}
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-zinc-900/30 border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 flex-1"
                >
                  <h4 className="text-base font-black uppercase text-white tracking-widest border-b border-white/10 pb-4">
                    SIMULATOR HYPERPARAMETERS
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                    <div className="space-y-4">
                      <h5 className="text-xs font-bold text-white uppercase tracking-wider">Network Settings</h5>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-zinc-500 uppercase font-black">Simulation Seed</label>
                        <input 
                          type="text" 
                          defaultValue="Isahnam-X-9420-Flutter" 
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-mono text-zinc-400 focus:outline-none focus:border-indigo-500" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-zinc-500 uppercase font-black">Port Forward Ingress</label>
                        <input 
                          type="text" 
                          defaultValue="0.0.0.0:3000 -> DevServer" 
                          disabled
                          className="w-full bg-zinc-950/40 border border-white/5 rounded-xl px-4 py-2.5 text-xs font-mono text-zinc-600 cursor-not-allowed" 
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-xs font-bold text-white uppercase tracking-wider">Render Engines</h5>
                      <div className="space-y-2">
                        <span className="text-[10px] text-zinc-500 uppercase font-black block">Active Pipeline Modules</span>
                        <div className="space-y-2 text-xs text-zinc-300">
                          <label className="flex items-center gap-2.5">
                            <input type="checkbox" defaultChecked className="rounded border-white/15 bg-zinc-900 text-indigo-500 focus:ring-0" />
                            <span>Ambient Light Orbs Reflection</span>
                          </label>
                          <label className="flex items-center gap-2.5">
                            <input type="checkbox" defaultChecked className="rounded border-white/15 bg-zinc-900 text-indigo-500 focus:ring-0" />
                            <span>Interactive Chart Gradients</span>
                          </label>
                          <label className="flex items-center gap-2.5">
                            <input type="checkbox" defaultChecked className="rounded border-white/15 bg-zinc-900 text-indigo-500 focus:ring-0" />
                            <span>Smooth Spring Layout Animations</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'logs' && (
                <motion.div
                  key="logs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-zinc-900/30 border border-white/10 rounded-2xl p-6 flex flex-col justify-between flex-1"
                >
                  <div>
                    <h4 className="text-base font-black uppercase text-white tracking-widest border-b border-white/10 pb-4 mb-6">
                      REAL-TIME STREAM TELEMETRY
                    </h4>
                    <div className="bg-black/90 border border-white/5 rounded-xl p-5 font-mono text-xs text-emerald-400 space-y-2 h-72 overflow-y-auto">
                      <p><span className="text-zinc-600">[2026-07-05 21:40]</span> SYSTEM: Microservice pipeline telemetry enabled on port 3000.</p>
                      <p><span className="text-zinc-600">[2026-07-05 21:41]</span> API: Fetch route compiled dynamically for Gemini AI sandbox streams.</p>
                      <p><span className="text-zinc-600">[2026-07-05 21:42]</span> STACK: CSS classes loaded with custom Inter/Space Grotesk typography headers.</p>
                      <p><span className="text-zinc-600">[2026-07-05 21:43]</span> REDIRECT: Secure WhatsApp messaging interface compiled and linked to +916203968940.</p>
                      <p><span className="text-zinc-600">[2026-07-05 21:44]</span> SHIELD: Staking vaults, server nodes, LMS classrooms, prompt sandboxes active.</p>
                      <p className="animate-pulse"><span className="text-zinc-600">[2026-07-05 21:45]</span> MONITOR: Watching socket ports for interaction triggers...</p>
                    </div>
                  </div>
                  <div className="text-zinc-500 font-mono text-[10px] mt-4 uppercase flex justify-between items-center">
                    <span>Active socket connections: 1</span>
                    <span>State synchronization: 0ms lag</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Statusbar of simulation window */}
            <div className="border-t border-white/10 pt-4 mt-6 flex flex-wrap items-center justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
              <span>STATUS: LIVE STREAM OK</span>
              <span>ISAHNAM SYSTEMS INC. All simulations securely isolated.</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
