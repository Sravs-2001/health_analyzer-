import React from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/themes/prism.css';
import { FileCode, Play, Globe, Download, Key, Lock, Unlock } from 'lucide-react';

const CodeEditor = ({ code, setCode, onAnalyze, onGitHubAnalyze, isFetchingRepo, githubToken, setGithubToken }) => {
  // ESM/CJS interop fallback
  const EditorComponent = Editor.default || Editor;
  const [gitUrl, setGitUrl] = React.useState('');
  const [showToken, setShowToken] = React.useState(false);
  
  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-brand-moss/40 overflow-hidden shadow-xl ring-1 ring-brand-moss/10 group focus-within:ring-brand-moss/30 transition-all duration-300">
      
      {/* Editor Header */}
      <div className="flex flex-col border-b border-gray-100/50 backdrop-blur-sm sticky top-0 z-10 bg-gray-50/80">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-moss/20 rounded-xl text-emerald-800">
                  <FileCode size={20} />
              </div>
            <div>
              <h3 className="font-bold text-gray-800 leading-none">Code Health Dashboard</h3>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-tight">JavaScript / TypeScript Analysis</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
                onClick={() => setShowToken(!showToken)}
                className={`p-2.5 rounded-xl transition-all ${showToken ? 'bg-amber-100 text-amber-600 shadow-inner' : 'bg-gray-100 text-gray-400 hover:text-gray-600'}`}
                title={showToken ? "Hide Token Input" : "Provide GitHub Token for Private Repos"}
            >
                {githubToken ? <Unlock size={18} /> : <Lock size={18} />}
            </button>
            <button 
                onClick={onAnalyze}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-earth hover:bg-brand-earth/90 text-white rounded-2xl text-sm font-bold shadow-lg shadow-brand-earth/20 transition-all active:scale-95 group/btn"
            >
                <Play size={16} className="fill-current group-hover/btn:translate-x-0.5 transition-transform" />
                Analyze Editor
            </button>
          </div>
        </div>

        {/* Token Input Bar (Conditional) */}
        {showToken && (
            <div className="px-8 pb-3 animate-in slide-in-from-top-2 duration-300">
                <div className="relative group/token">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-500">
                        <Key size={14} />
                    </div>
                    <input 
                        type="password" 
                        placeholder="Paste Personal Access Token (PAT) for Private Repos"
                        className="w-full bg-amber-50/50 border border-amber-100 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400 placeholder:text-amber-300 transition-all"
                        value={githubToken}
                        onChange={(e) => setGithubToken(e.target.value)}
                    />
                </div>
            </div>
        )}

        {/* GitHub Input Utility Bar */}
        <div className="px-8 pb-4 pt-1 flex items-center gap-4">
          <div className="relative flex-1 group/input">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-brand-earth transition-colors">
              <Globe size={16} />
            </div>
            <input 
              type="text" 
              placeholder="Paste GitHub Repository URL (e.g. github.com/owner/repo)"
              className="w-full bg-white/50 border border-gray-200/60 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-earth/20 focus:border-brand-earth placeholder:text-gray-300 transition-all"
              value={gitUrl}
              onChange={(e) => setGitUrl(e.target.value)}
            />
          </div>
          <button 
            disabled={isFetchingRepo || !gitUrl.toLowerCase().includes('github.com')}
            onClick={() => onGitHubAnalyze(gitUrl)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-bold hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed group/fetch shadow-lg shadow-black/5 active:scale-95"
          >
            {isFetchingRepo ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Download size={14} className="group-hover/fetch:translate-y-0.5 transition-transform" />
            )}
            Fetch & Analyze
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 overflow-auto bg-[#FAFAFA] relative">
        <div className="absolute left-0 top-0 w-12 h-full bg-gray-50/50 border-r border-gray-100 select-none pointer-events-none flex flex-col items-center pt-5 text-gray-300 font-mono text-xs leading-6">
            {Array.from({ length: 50 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
            ))}
        </div>
        
        <div className="pl-12">
            <EditorComponent
                value={code}
                onValueChange={code => setCode(code)}
                highlight={code => Prism.highlight(code, Prism.languages.javascript, 'javascript')}
                padding={20}
                style={{
                    fontFamily: '"Fira code", "Fira Mono", monospace',
                    fontSize: 14,
                    minHeight: '100%',
                    backgroundColor: 'transparent',
                    lineHeight: '1.5rem',
                }}
                className="focus:outline-none"
            />
        </div>
      </div>
      
      {/* Editor Footer */}
      <div className="px-6 py-3 bg-gray-50/30 border-t border-gray-100 text-[10px] text-gray-400 font-medium uppercase tracking-wider flex justify-between items-center sm:px-8">
        <span>Ready to analyze</span>
        <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-brand-moss rounded-full animate-pulse" />
            <span>Local Processing Only</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
