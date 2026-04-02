import React from 'react';
import { ShieldCheck, Zap, HeartPulse, Globe, Lock, ArrowRight, Code, BarChart3, Search } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-brand-cream/30 overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/40 border-b border-brand-moss/10">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-brand-moss/20 rounded-xl flex items-center justify-center text-brand-moss">
              <HeartPulse size={22} className="opacity-80" />
            </div>
            <span className="text-xl font-black text-gray-800 tracking-tight">CodeHealth<span className="text-brand-earth">.ai</span></span>
          </div>
          
          <button 
            onClick={onStart}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-brand-earth text-white rounded-2xl text-sm font-bold shadow-lg shadow-brand-earth/20 hover:scale-[1.02] transition-all active:scale-[0.98]"
          >
            Start Analysis <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-20 relative">
        {/* Background Decor */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-moss/10 rounded-full blur-[100px] -z-10 animate-pulse" />
        <div className="absolute bottom-40 right-1/4 w-[500px] h-[500px] bg-brand-earth/5 rounded-full blur-[120px] -z-10" />

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8 mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-moss/10 rounded-full border border-brand-moss/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Zap size={14} className="text-brand-moss" />
              <span className="text-xs font-bold text-brand-moss/80 uppercase tracking-widest leading-none">The Future of Code Integrity</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 leading-[1.05] tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Check the <span className="text-brand-earth italic underline decoration-brand-earth/20">Pulse</span> of your code repository.
            </h1>
            
            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Instant static analysis for JavaScript & TypeScript. Detect complexity, 
              redundancy, and code health issues in local snippets or remote GitHub repos.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-10 py-5 bg-brand-earth text-white rounded-[2rem] text-lg font-black shadow-2xl shadow-brand-earth/30 hover:shadow-brand-earth/50 hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3 active:scale-95 group"
              >
                Get Started Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-brand-moss/20 text-gray-700 rounded-[2rem] text-lg font-bold hover:bg-brand-moss/10 transition-all flex items-center justify-center gap-3 active:scale-95">
                <Code size={20} className="text-brand-moss" />
                View Sample
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 mb-40 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            {[
              { 
                icon: <BarChart3 className="text-amber-600" />, 
                title: "Complexity Audit", 
                desc: "Automatic detection of O(n) and O(n²) loops to prevent performance bottlenecks." 
              },
              { 
                icon: <Search className="text-brand-moss" />, 
                title: "Recursive Scanning", 
                desc: "Deep-scans entire public or private GitHub repositories for relevant source files." 
              },
              { 
                icon: <Lock className="text-blue-600" />, 
                title: "Privacy First", 
                desc: "Token-based authentication for private repos. Your data never leaves your browser." 
              }
            ].map((feature, i) => (
              <div key={i} className="p-10 bg-white rounded-[2.5rem] border border-brand-moss/10 shadow-sm hover:shadow-xl hover:border-brand-moss/30 transition-all duration-500 group">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Integration Badge */}
          <div className="text-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-8">Seamlessly Integrates with</span>
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
               <div className="flex items-center gap-3 text-2xl font-bold"><Globe /> GitHub</div>
               <div className="flex items-center gap-3 text-2xl font-bold"><Code /> Vite</div>
               <div className="flex items-center gap-3 text-2xl font-bold text-blue-600"><Zap /> TypeScript</div>
            </div>
          </div>
        </div>
      </main>

      {/* Stats Footer */}
      <footer className="py-20 bg-gray-900 text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           <div>
              <div className="text-4xl font-black text-brand-earth mb-1">100+</div>
              <div className="text-sm font-bold text-gray-400 uppercase">Metrics Tracked</div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-earth mb-1">&lt; 1s</div>
              <div className="text-sm font-bold text-gray-400 uppercase">Analysis Speed</div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-earth mb-1">0</div>
              <div className="text-sm font-bold text-gray-400 uppercase">Server Storage</div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-earth mb-1">∞</div>
              <div className="text-sm font-bold text-gray-400 uppercase">Code Clarity</div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
