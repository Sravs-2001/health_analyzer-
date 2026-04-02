import React from 'react';

const ScoreCircle = ({ score = 0 }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (s) => {
    if (s >= 80) return '#4caf50'; // Green
    if (s >= 50) return '#ff9800'; // Orange
    return '#f44336'; // Red
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg className="w-40 h-40 transform -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="#E9EDC9"
          strokeWidth="8"
          fill="transparent"
          className="transition-all duration-500 ease-out"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke={getScoreColor(score)}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute text-3xl font-bold text-gray-800">
        {Math.round(score)}
      </div>
    </div>
  );
};

export default ScoreCircle;
