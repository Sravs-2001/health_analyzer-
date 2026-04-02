import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const IssuesList = ({ issues = [] }) => {
  if (issues.length === 0) {
    return (
      <div className="p-4 bg-brand-grass/30 rounded-lg text-emerald-800 border border-emerald-200">
        ✨ No significant issues found. Great job!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {issues.map((issue) => (
        <div
          key={issue.id}
          className={`flex items-start gap-4 p-4 rounded-xl border transition-all hover:translate-x-1 ${
            issue.type === 'critical' 
              ? 'bg-rose-50 border-rose-200 text-rose-800 shadow-rose-200/20'
              : issue.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-800 shadow-amber-200/20'
              : 'bg-blue-50 border-blue-200 text-blue-800 shadow-blue-200/20'
          }`}
        >
          <div className="mt-0.5">
            {issue.type === 'critical' ? (
              <AlertCircle className="w-5 h-5 text-rose-600" />
            ) : issue.type === 'warning' ? (
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            ) : (
              <Info className="w-5 h-5 text-blue-600" />
            )}
          </div>
          <div>
            <p className="line-clamp-2 leading-relaxed">{issue.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IssuesList;
