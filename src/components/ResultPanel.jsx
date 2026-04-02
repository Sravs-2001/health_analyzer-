import React from 'react';
import ScoreCircle from './ScoreCircle';
import IssuesList from './IssuesList';
import { Clock, CheckCircle2 } from 'lucide-react';

// Simple icon for internal use in grid
const InternalAlertCircle = ({ className, size = 24 }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

const ResultPanel = ({ analysis }) => {
  const { score, complexity, issues } = analysis;

  return (
    <div className="h-full bg-brand-cream/40 p-10 flex flex-col gap-8 rounded-3xl border border-brand-beige shadow-sm animate-fade-in overflow-y-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Results</h2>
        <p className="text-gray-600 mb-6 font-medium">Your code's health at a glance</p>
        
        <div className="flex flex-col items-center justify-center mb-8">
            <ScoreCircle score={score} />
            <div className={`mt-4 px-4 py-1.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 ${
                score >= 80 ? 'bg-emerald-100 text-emerald-700' : 
                score >= 50 ? 'bg-amber-100 text-amber-700' : 
                'bg-rose-100 text-rose-700'
            }`}>
                {score >= 80 ? <CheckCircle2 size={16} /> : null }
                {score >= 80 ? 'Healthy Code' : score >= 50 ? 'Needs Attention' : 'Critical Issues'}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-brand-beige/50 p-4 rounded-2xl flex flex-col items-center justify-center border border-brand-earth/20 group hover:bg-brand-earth/10 transition-colors">
                <Clock className="w-6 h-6 text-brand-earth mb-2" />
                <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">Complexity</span>
                <span className="text-2xl font-bold text-gray-800">{complexity}</span>
            </div>
            <div className="bg-brand-moss/30 p-4 rounded-2xl flex flex-col items-center justify-center border border-brand-moss/50 group hover:bg-brand-moss/40 transition-colors">
                <InternalAlertCircle className="w-6 h-6 text-emerald-700 mb-2" />
                <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">Issues Found</span>
                <span className="text-2xl font-bold text-gray-800">{issues.length}</span>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">Detailed Findings</h3>
        <IssuesList issues={issues} />
      </div>

    </div>
  );
};

export default ResultPanel;
