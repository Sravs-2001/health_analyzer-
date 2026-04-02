import { estimateComplexity } from './complexity';

/**
 * Main analyzer function to check code health
 */
export const analyzeCode = (code) => {
  if (!code || code.trim() === '') {
    return {
      score: 100,
      complexity: 'O(1)',
      issues: [],
    };
  }

  const lines = code.split('\n');
  const issues = [];
  let score = 100;

  // 1. Detect function length
  const functionRegex = /(function\s+\w+\s*\(|(const|let)\s+\w+\s*=\s*(async\s+)?(\([^)]*\)|[\w$]+)\s*=>)/g;
  let matches;
  while ((matches = functionRegex.exec(code)) !== null) {
      // Very rough line counting within a block
      // In a real analyzer, I'd use an AST parser like Babel, 
      // but for this MVP, regex and line counting works.
      const startLine = code.substring(0, matches.index).split('\n').length;
      const restCode = code.substring(matches.index);
      
      // Find matching brace for the function
      let openBraces = 0;
      let functionCode = '';
      let i = restCode.indexOf('{');
      if (i !== -1) {
          openBraces = 1;
          i++;
          while (openBraces > 0 && i < restCode.length) {
              if (restCode[i] === '{') openBraces++;
              if (restCode[i] === '}') openBraces--;
              functionCode += restCode[i];
              i++;
          }
      }
      
      const functionLines = functionCode.split('\n').length;
      if (functionLines > 50) {
          issues.push({
              id: `func-len-${startLine}`,
              type: 'warning',
              message: `Function too long (${functionLines} lines at line ${startLine})`,
              line: startLine
          });
          score -= 15;
      }

      // Detect Variables per function
      const varCount = (functionCode.match(/\b(const|let|var)\b/g) || []).length;
      if (varCount > 10) {
          issues.push({
              id: `too-many-vars-${startLine}`,
              type: 'warning',
              message: `Too many variables (${varCount}) in function at line ${startLine}`,
              line: startLine
          });
          score -= 10;
      }
  }

  // 2. Nested loops (more than 1 depth)
  const complexity = estimateComplexity(code);
  if (complexity === 'O(n²)') {
      issues.push({
          id: 'nested-loops-n2',
          type: 'warning',
          message: 'Nested loops (O(n²)) detected. Consider optimizing if possible.',
      });
      score -= 20;
  } else if (complexity === 'O(n³)') {
      issues.push({
          id: 'nested-loops-n3',
          type: 'critical',
          message: 'Multiple nested loops (O(n³)) detected. Potential performance bottleneck.',
      });
      score -= 35;
  }

  // 3. Repeated lines (Basic duplicate string search)
  const lineCounts = {};
  lines.forEach(l => {
      const trimmed = l.trim();
      if (trimmed.length > 10) { // Only track reasonably long lines
          lineCounts[trimmed] = (lineCounts[trimmed] || 0) + 1;
      }
  });
  
  const duplicatedLines = Object.keys(lineCounts).filter(l => lineCounts[l] > 3);
  if (duplicatedLines.length > 0) {
      issues.push({
          id: 'duplicate-lines',
          type: 'info',
          message: `${duplicatedLines.length} blocks of repeated code detected. Use reusable functions.`,
      });
      score -= 5 * duplicatedLines.length;
  }

  // Final scoring clamps
  score = Math.max(0, Math.min(100, score));

  return {
      score,
      complexity,
      issues
  };
};
