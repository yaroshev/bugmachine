import React, { useState, useRef, useEffect } from 'react';
import { Clock, Zap, AlertTriangle, Cpu, Brain, Shield, Rocket, Download, Star, Check, X, Crown, Sparkles } from 'lucide-react';
import { analyzeCodeWithGemini, getCodeSummary, AnalysisResult } from './services/geminiService';

interface BugReport {
  year: number;
  severity: 'low' | 'medium' | 'high' | 'critical' | 'apocalyptic';
  title: string;
  description: string;
  technology: string;
  line: number;
  category: 'performance' | 'security' | 'quantum' | 'ai-ethics' | 'existential';
}

interface AnalysisState {
  isAnalyzing: boolean;
  error: string | null;
  codeSummary: string | null;
}

const FUTURE_TECHNOLOGIES = [
  'Quantum Compiler v12.4',
  'Neural-Link IDE 2031',
  'Blockchain-Based Runtime',
  'AI Code Reviewer 3000',
  'Holographic Debugger',
  'Time-Crystal CPU',
  'Consciousness.js Framework',
  'Multiverse Testing Suite',
  'Emotion-Driven Algorithms',
  'Telepathic API Gateway'
];

const ANALYSIS_MODES = [
  { id: 'performance', name: 'Performance', icon: Zap },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'quantum', name: 'Quantum', icon: Cpu },
  { id: 'ai-ethics', name: 'AI Ethics', icon: Brain },
];

function App() {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'pricing'>('analyzer');
  const [code, setCode] = useState(`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Call with large number
fibonacci(50);`);
  
  const [bugReports, setBugReports] = useState<BugReport[]>([]);
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    isAnalyzing: false,
    error: null,
    codeSummary: null
  });
  const [selectedMode, setSelectedMode] = useState('performance');
  const [currentYear, setCurrentYear] = useState(2025);
  const timelineRef = useRef<HTMLDivElement>(null);

  const generateCodeSummary = async () => {
    try {
      const summary = await getCodeSummary(code);
      setAnalysisState(prev => ({ ...prev, codeSummary: summary }));
    } catch (error) {
      console.error('Failed to generate code summary:', error);
    }
  };

  const runAnalysis = async () => {
    setAnalysisState({
      isAnalyzing: true,
      error: null,
      codeSummary: null
    });
    setBugReports([]);
    
    try {
      // Generate code summary
      await generateCodeSummary();
      
      // Run Gemini analysis
      const analysisResults = await analyzeCodeWithGemini({
        code,
        mode: selectedMode as 'performance' | 'security' | 'quantum' | 'ai-ethics'
      });
      
      setBugReports(analysisResults);
    
    // Animate timeline with easter eggs
    setCurrentYear(2025);
    const maxYear = Math.max(...analysisResults.map(r => r.year));
    const interval = setInterval(() => {
      setCurrentYear(prev => {
        if (prev >= maxYear) {
          clearInterval(interval);
          return maxYear;
        }
        return prev + 1;
      });
    }, 100);
      
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysisState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Analysis failed. Please try again.'
      }));
    } finally {
      setAnalysisState(prev => ({ ...prev, isAnalyzing: false }));
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-400 border-green-400';
      case 'medium': return 'text-yellow-400 border-yellow-400';
      case 'high': return 'text-orange-400 border-orange-400';
      case 'critical': return 'text-red-400 border-red-400';
      case 'apocalyptic': return 'text-purple-400 border-purple-400';
      default: return 'text-blue-400 border-blue-400';
    }
  };

  const getSeverityEmoji = (severity: string) => {
    switch (severity) {
      case 'low': return '🍕';
      case 'medium': return '⚠️';
      case 'high': return '🚨';
      case 'critical': return '💀';
      case 'apocalyptic': return '🔥';
      default: return '🤖';
    }
  };

  const getEasterEggYear = (year: number) => {
    if (year >= 3021) {
      return { year: 3021, message: '🔥 Heat death of the universe. All bugs resolved.' };
    }
    if (year <= 1999) {
      return { year: 1999, message: '💥 Y2K bug resurfaces in reverse. Time flows backwards.' };
    }
    if (year >= 3000) {
      return { year: 3000, message: '👽 Alien code review: "Your indentation offends our species."' };
    }
    if (year >= 2500) {
      return { year: 2500, message: '🤖 AI overlords declare this function "cute but primitive".' };
    }
    return null;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'performance': return <Zap className="w-4 h-4" />;
      case 'security': return <Shield className="w-4 h-4" />;
      case 'quantum': return <Cpu className="w-4 h-4" />;
      case 'ai-ethics': return <Brain className="w-4 h-4" />;
      case 'existential': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const exportReports = () => {
    const currentDate = new Date().toLocaleDateString();
    const maxYear = Math.max(...bugReports.map(r => r.year));
    
    const reportText = `╔══════════════════════════════════════════════════════════════╗
║                    🚀 FUTURE BUG REPORT 🚀                    ║
║                                                              ║
║  Generated by: Time Machine Debugger v2.0                   ║
║  Analysis Date: ${currentDate}                                    ║
║  Timeline Range: 2025 - ${maxYear}                                    ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

${bugReports.map((report, index) => 
  `╔══════════════════════════════════════════════════════════════╗
║ BUG REPORT #${index + 1} - YEAR ${report.year}                        ║
╠══════════════════════════════════════════════════════════════╣
║ ${getSeverityEmoji(report.severity)} SEVERITY: ${report.severity.toUpperCase().padEnd(20)} ║
║ 🔧 TECHNOLOGY: ${report.technology.padEnd(30)} ║
║ 📍 LINE: ${report.line.toString().padEnd(40)} ║
║                                                              ║
║ 📋 TITLE: ${report.title.padEnd(50)} ║
║                                                              ║
║ 📝 DESCRIPTION:                                              ║
║ ${report.description.split('\n').map(line => 
    line.length > 50 ? line.match(/.{1,50}/g)?.join('\n║ ') || line : line
  ).join('\n║ ').padEnd(50)} ║
╚══════════════════════════════════════════════════════════════╝

`).join('')}

╔══════════════════════════════════════════════════════════════╗
║                    🤖 AI OVERLORD SIGNATURE 🤖               ║
║                                                              ║
║  This report has been analyzed and certified by our         ║
║  advanced AI systems. All predictions are based on          ║
║  quantum probability calculations and temporal analysis.    ║
║                                                              ║
║  Signed: AI Overlord v2137                                  ║
║  Date: ${new Date().toLocaleDateString()} (Earth Standard Time)        ║
║  Certification: ✅ FUTURE-PROOF GUARANTEED                  ║
║                                                              ║
║  "Your bugs today, our entertainment tomorrow."             ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

⚠️  DISCLAIMER: This is a humorous tool for entertainment purposes.
   While the AI analysis is real, the future predictions are 
   purely fictional and should not be taken seriously.
   
   Built with ❤️ and 🤖 by the Time Machine Debugger team.`;

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `future-bug-reports-${maxYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const pricingTiers = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with AI code analysis',
      features: [
        '5 AI analyses per day',
        'Basic performance analysis',
        'Code summary generation',
        'Export to text format',
        'Community support'
      ],
      limitations: [
        'Limited to 100 lines of code',
        'No security analysis',
        'No quantum analysis',
        'No AI ethics analysis'
      ],
      cta: 'Start Free',
      ctaAction: () => setActiveTab('analyzer'),
      popular: false,
      icon: <Clock className="w-6 h-6" />
    },
    {
      name: 'Pro',
      price: '$11.99',
      period: 'per month',
      description: 'For serious developers who need advanced analysis',
      features: [
        'Unlimited AI analyses',
        'All analysis modes (Performance, Security, Quantum, AI Ethics)',
        'Advanced code insights',
        'Priority AI processing',
        'Export to multiple formats',
        'Email support',
        'Custom analysis parameters'
      ],
      limitations: [],
      cta: 'Upgrade to Pro',
      ctaAction: () => alert('Pro upgrade coming soon! 🚀'),
      popular: true,
      icon: <Star className="w-6 h-6" />
    },
    {
      name: 'Enterprise',
      price: '$24.99',
      period: 'per month',
      description: 'For teams and organizations with advanced needs',
      features: [
        'Everything in Pro',
        'Team collaboration features',
        'API access for integrations',
        'Custom AI model training',
        'Advanced reporting & analytics',
        'Priority support',
        'Custom deployment options',
        'White-label solutions'
      ],
      limitations: [],
      cta: 'Contact Sales',
      ctaAction: () => alert('Enterprise sales team will contact you! 📞'),
      popular: false,
      icon: <Crown className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent_70%)]"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Time Machine Debugger
                  </h1>
                  <p className="text-gray-400 text-sm">Predicting bugs since the future</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-blue-400">{currentYear}</div>
                  <div className="text-xs text-gray-500">Current Timeline</div>
                  {getEasterEggYear(currentYear) && (
                    <div className="text-xs text-yellow-400 animate-pulse mt-1">
                      {getEasterEggYear(currentYear)?.message}
                    </div>
                  )}
                </div>
                <Rocket className="w-8 h-8 text-purple-400 animate-pulse" />
              </div>
            </div>
            
            {/* Navigation Tabs */}
            <div className="mt-4 flex space-x-1 bg-gray-800/50 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('analyzer')}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === 'analyzer'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                    : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>AI Analyzer</span>
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === 'pricing'
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                    : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Pricing</span>
              </button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          {activeTab === 'analyzer' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Code Input Panel */}
              <div className="space-y-6">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Cpu className="w-5 h-5 mr-2 text-blue-400" />
                  Code Input
                </h2>
                
                {/* Analysis Mode Selector */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {ANALYSIS_MODES.map((mode) => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          onClick={() => setSelectedMode(mode.id)}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all ${
                            selectedMode === mode.id
                              ? 'bg-blue-500/20 border-blue-400 text-blue-400'
                              : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-gray-500'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{mode.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-64 bg-gray-900/50 border border-gray-700 rounded-lg p-4 font-mono text-sm text-gray-100 resize-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 focus:outline-none transition-all"
                    placeholder="Paste your code here to see its future..."
                    spellCheck={false}
                  />
                  <div className="absolute top-2 right-2 text-xs text-gray-500 font-mono">
                    {code.split('\n').length} lines
                  </div>
                </div>

                <button
                  onClick={runAnalysis}
                  disabled={analysisState.isAnalyzing || !code.trim()}
                  className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  {analysisState.isAnalyzing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Analyzing with AI...</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-5 h-5" />
                      <span>Run AI Analysis</span>
                    </>
                  )}
                </button>

                {/* Error Display */}
                {analysisState.error && (
                  <div className="mt-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-red-400">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="font-semibold">Analysis Error</span>
                    </div>
                    <p className="text-red-300 text-sm mt-2">{analysisState.error}</p>
                  </div>
                )}

                {/* Code Summary */}
                {analysisState.codeSummary && (
                  <div className="mt-4 p-4 bg-blue-900/20 border border-blue-500/50 rounded-lg">
                    <div className="flex items-center space-x-2 text-blue-400 mb-2">
                      <Brain className="w-5 h-5" />
                      <span className="font-semibold">AI Code Summary</span>
                    </div>
                    <p className="text-blue-300 text-sm">{analysisState.codeSummary}</p>
                  </div>
                )}
              </div>

              {/* Timeline Visualization */}
              {bugReports.length > 0 && (
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-100">Bug Timeline</h3>
                  <div className="relative">
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                        style={{ width: `${((currentYear - 2025) / (2035 - 2025)) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                      <span>2025</span>
                      <span>2035</span>
                    </div>
                    <div className="absolute -top-1 w-full">
                      {bugReports.map((report, index) => {
                        const position = ((report.year - 2025) / (2035 - 2025)) * 100;
                        return (
                          <div
                            key={index}
                            className="absolute w-4 h-4 transform -translate-x-1/2"
                            style={{ left: `${position}%` }}
                          >
                            <div className={`w-4 h-4 rounded-full border-2 ${getSeverityColor(report.severity)} bg-gray-900 transition-all duration-200 hover:scale-125`}>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bug Reports Panel */}
            <div className="space-y-6">
              {bugReports.length > 0 && (
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-100">Future Bug Reports</h2>
                  <button
                    onClick={exportReports}
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
              )}

              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {bugReports.map((report, index) => (
                  <div
                    key={index}
                    className={`bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 hover:border-gray-600 transition-all duration-200 ${
                      currentYear >= report.year ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg border ${getSeverityColor(report.severity)}`}>
                          {getCategoryIcon(report.category)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-blue-400">{report.year}</span>
                            <span className={`px-2 py-1 rounded text-xs font-semibold border ${getSeverityColor(report.severity)}`}>
                              {getSeverityEmoji(report.severity)} {report.severity.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">Line {report.line} • {report.technology}</p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-2">{report.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{report.description}</p>
                  </div>
                ))}

                {bugReports.length === 0 && !analysisState.isAnalyzing && (
                  <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">No AI Analysis</h3>
                    <p className="text-gray-500">Add some code and run AI analysis to see real insights!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          ) : (
            /* Pricing Tab */
            <div className="max-w-7xl mx-auto">
              {/* Hero Section */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Choose Your Future
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Unlock the power of AI-driven code analysis with our time-tested pricing plans
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span>No setup fees</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span>Cancel anytime</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span>14-day free trial</span>
                  </div>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {pricingTiers.map((tier, index) => (
                  <div
                    key={tier.name}
                    className={`relative bg-gray-800/50 backdrop-blur-sm rounded-xl border p-8 transition-all duration-300 hover:scale-105 ${
                      tier.popular
                        ? 'border-blue-400/50 shadow-lg shadow-blue-500/20'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>Most Popular</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="text-center mb-6">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                        tier.popular 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                          : 'bg-gray-700 text-gray-300'
                      }`}>
                        {tier.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                      <div className="mb-2">
                        <span className="text-4xl font-bold text-white">{tier.price}</span>
                        <span className="text-gray-400 ml-2">/{tier.period}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{tier.description}</p>
                    </div>

                    <div className="space-y-4 mb-8">
                      {tier.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                      {tier.limitations.map((limitation, limitIndex) => (
                        <div key={limitIndex} className="flex items-center space-x-3">
                          <X className="w-5 h-5 text-red-400 flex-shrink-0" />
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={tier.ctaAction}
                      className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                        tier.popular
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg shadow-blue-500/25'
                          : 'bg-gray-700 hover:bg-gray-600 text-white'
                      }`}
                    >
                      {tier.cta}
                    </button>
                  </div>
                ))}
              </div>

              {/* Feature Comparison */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 mb-12">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Feature Comparison</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left py-3 px-4 text-gray-300">Features</th>
                        <th className="text-center py-3 px-4 text-gray-300">Free</th>
                        <th className="text-center py-3 px-4 text-blue-400">Pro</th>
                        <th className="text-center py-3 px-4 text-purple-400">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b border-gray-700/50">
                        <td className="py-3 px-4 text-gray-300">AI Analyses per day</td>
                        <td className="text-center py-3 px-4 text-gray-400">5</td>
                        <td className="text-center py-3 px-4 text-gray-300">Unlimited</td>
                        <td className="text-center py-3 px-4 text-gray-300">Unlimited</td>
                      </tr>
                      <tr className="border-b border-gray-700/50">
                        <td className="py-3 px-4 text-gray-300">Code line limit</td>
                        <td className="text-center py-3 px-4 text-gray-400">100</td>
                        <td className="text-center py-3 px-4 text-gray-300">Unlimited</td>
                        <td className="text-center py-3 px-4 text-gray-300">Unlimited</td>
                      </tr>
                      <tr className="border-b border-gray-700/50">
                        <td className="py-3 px-4 text-gray-300">Analysis modes</td>
                        <td className="text-center py-3 px-4 text-gray-400">Performance only</td>
                        <td className="text-center py-3 px-4 text-gray-300">All modes</td>
                        <td className="text-center py-3 px-4 text-gray-300">All modes</td>
                      </tr>
                      <tr className="border-b border-gray-700/50">
                        <td className="py-3 px-4 text-gray-300">Export formats</td>
                        <td className="text-center py-3 px-4 text-gray-400">Text only</td>
                        <td className="text-center py-3 px-4 text-gray-300">Multiple</td>
                        <td className="text-center py-3 px-4 text-gray-300">All formats</td>
                      </tr>
                      <tr className="border-b border-gray-700/50">
                        <td className="py-3 px-4 text-gray-300">Support</td>
                        <td className="text-center py-3 px-4 text-gray-400">Community</td>
                        <td className="text-center py-3 px-4 text-gray-300">Email</td>
                        <td className="text-center py-3 px-4 text-gray-300">Priority</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-gray-300">API Access</td>
                        <td className="text-center py-3 px-4 text-gray-400">-</td>
                        <td className="text-center py-3 px-4 text-gray-400">-</td>
                        <td className="text-center py-3 px-4 text-green-400">✓</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Can I change plans anytime?</h4>
                    <p className="text-gray-400 text-sm">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Is there a free trial?</h4>
                    <p className="text-gray-400 text-sm">Yes, all paid plans come with a 14-day free trial. No credit card required to start.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">What payment methods do you accept?</h4>
                    <p className="text-gray-400 text-sm">We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Can I cancel anytime?</h4>
                    <p className="text-gray-400 text-sm">Absolutely. You can cancel your subscription at any time with no cancellation fees.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <footer className="mt-16 text-center text-gray-500 text-sm">
            <p className="mb-2">
              ⚠️ Disclaimer: This tool provides real AI-powered code analysis using Google's Gemini API. 
              Results are generated by AI and should be reviewed by developers.
            </p>
            <p>
              Built with React + TypeScript + Tailwind CSS • 
              Powered by Google Gemini AI
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;