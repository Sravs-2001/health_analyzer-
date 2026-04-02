import React, { useState, useEffect, useCallback } from 'react';
import CodeEditor from './components/CodeEditor';
import ResultPanel from './components/ResultPanel';
import { analyzeCode } from './utils/analyzer';
import { fetchRepoContents } from './utils/github';
import { ShieldCheck, Zap, HeartPulse, History } from 'lucide-react';

const DEFAULT_CODE = `function calculateSum(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      console.log('Checking nested loops');
      total += numbers[i] + numbers[j];
    }
  }
  return total;
}

const user = { name: 'Dev', age: 25 }; 
const x = 1, y = 2, z = 3, a = 4, b = 5, c = 6, d = 7, e = 8, f = 9, g = 10, h = 11;
`;

const App = () => {
    // 1. State Management
    const [code, setCode] = useState(() => {
        const saved = localStorage.getItem('code-analyzer-input');
        return saved || DEFAULT_CODE;
    });

    const [analysis, setAnalysis] = useState({
        score: 100,
        complexity: 'O(1)',
        issues: []
    });

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isFetchingRepo, setIsFetchingRepo] = useState(false);
    const [githubToken, setGithubToken] = useState('');

    // 2. Core Actions
    const handleAnalyze = useCallback((codeToAnalyze) => {
        setIsAnalyzing(true);
        const targetCode = typeof codeToAnalyze === 'string' ? codeToAnalyze : code;
        
        // Save to localStorage if it's the current code
        if (typeof codeToAnalyze !== 'string') {
            localStorage.setItem('code-analyzer-input', code);
        }
        
        // Brief timeout for visual feedback
        setTimeout(() => {
            const results = analyzeCode(targetCode);
            setAnalysis(results);
            setIsAnalyzing(false);
        }, 300);
    }, [code]);

    const handleGitHubAnalyze = async (url) => {
        setIsFetchingRepo(true);
        const trimmedToken = githubToken.trim();
        try {
            const result = await fetchRepoContents(url, trimmedToken);
            setCode(result.combinedCode);
            handleAnalyze(result.combinedCode);
            alert(`Successfully fetched ${result.fileCount} files from ${result.repoName}`);
        } catch (err) {
            console.error('Fetch Error:', err);
            const cleanUrl = url.toLowerCase().trim().replace(/https?:\/\//, '').replace(/www\./, '');
            const match = cleanUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
            const owner = match ? match[1] : 'unknown';
            const repo = match ? match[2].split('/')[0].split('#')[0].split('?')[0].replace(/\.git$/, '') : 'unknown';
            alert(`Error fetching repo: ${err.message}\n\n[Parsed Details]\nOwner: ${owner}\nRepo: ${repo}`);
        } finally {
            setIsFetchingRepo(false);
        }
    };

    // 3. Effects (Initial Load)
    useEffect(() => {
        handleAnalyze();
    }, []); // Only once at mount to analyze initial code

    return (
        <div className="min-h-screen bg-brand-cream/20 flex flex-col p-6 sm:p-10 gap-10 font-sans selection:bg-brand-moss selection:text-emerald-900">
            
            {/* Header Section */}
            <header className="max-w-7xl mx-auto w-full flex flex-col items-center gap-6 text-center animate-slide-down">
                <div className="flex items-center gap-4 px-6 py-2 bg-brand-moss/10 rounded-full border border-brand-moss/30 shadow-inner group">
                    <HeartPulse className="text-brand-earth animate-pulse group-hover:scale-110 transition-transform" />
                    <span className="text-brand-earth font-bold tracking-tight uppercase text-sm">Vital Metrics Analyzer</span>
                    <ShieldCheck className="text-brand-earth group-hover:scale-110 transition-transform" />
                </div>
                
                <div className="space-y-4">
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none bg-linear-to-r from-gray-900 via-brand-earth to-gray-800 bg-clip-text text-transparent">
                        Code Health & Efficiency
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-gray-500 font-medium leading-relaxed">
                        Improve your codebase with real-time health scoring and complexity estimation.
                        Built for developers who value performance and clean architecture.
                    </p>
                </div>
            </header>

            {/* Main Content: Split Screen Layout */}
            <main className="max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[700px]">
                
                {/* Left Side: Code Editor (8 columns wide) */}
                <section className="lg:col-span-7 xl:col-span-8 group relative overflow-hidden flex flex-col">
                    <CodeEditor 
                        code={code} 
                        setCode={setCode} 
                        onAnalyze={() => handleAnalyze()} 
                        onGitHubAnalyze={handleGitHubAnalyze}
                        isFetchingRepo={isFetchingRepo}
                        githubToken={githubToken}
                        setGithubToken={setGithubToken}
                    />
                    
                    {/* Floating Info Badge */}
                    <div className="absolute right-8 bottom-20 px-4 py-2 bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl shadow-xl flex items-center gap-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all pointer-events-none">
                        <Zap size={16} className="text-brand-earth animate-bounce" />
                        <span className="text-xs font-bold text-brand-earth">Fast Static Logic</span>
                    </div>
                </section>

                {/* Right Side: Results Panel (4 columns wide) */}
                <aside className={`lg:col-span-5 xl:col-span-4 h-full relative ${isAnalyzing ? 'blur-[1px] opacity-80 pointer-events-none' : ''} transition-all duration-300`}>
                    <ResultPanel analysis={analysis} />
                    
                    {/* Analyzing Overlay Indicator */}
                    {isAnalyzing && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-[1px] rounded-3xl z-20">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-brand-earth border-t-transparent rounded-full animate-spin shadow-xl"></div>
                                <span className="font-bold text-brand-earth animate-pulse">Scanning Code...</span>
                            </div>
                        </div>
                    )}
                </aside>
            </main>

            {/* Footer / History Toggle Placeholder */}
            <footer className="max-w-7xl mx-auto w-full flex justify-between items-center py-6 border-t border-brand-moss/20">
                <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-gray-400 hover:text-brand-earth font-bold text-sm transition-colors group">
                        <History size={18} className="group-hover:-rotate-45 transition-transform" />
                        Analysis Logs
                    </button>
                    <span className="h-4 w-px bg-gray-200" />
                    <span className="text-gray-300 font-bold text-sm">v1.2.0 Stable Build</span>
                </div>
                
                <div className="flex items-center gap-4">
                    <span className="text-gray-400 font-medium text-sm">Built for high efficiency</span>
                    <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-brand-moss/40" />
                        <div className="w-2 h-2 rounded-full bg-brand-grass/40" />
                        <div className="w-2 h-2 rounded-full bg-brand-cream/40" />
                        <div className="w-2 h-2 rounded-full bg-brand-beige/40" />
                        <div className="w-2 h-2 rounded-full bg-brand-earth/40" />
                    </div>
                </div>
            </footer>

            {/* Custom Background Decorations */}
            <div className="fixed top-0 right-0 -z-10 w-[600px] h-[600px] bg-brand-moss/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-brand-earth/5 rounded-full blur-[100px] pointer-events-none" />
        </div>
    );
};

export default App;
