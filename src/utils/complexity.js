/**
 * Estimate time complexity based on loop nesting
 */
export const estimateComplexity = (code) => {
  const lines = code.split('\n');
  let maxLoopDepth = 0;
  let currentDepth = 0;
  
  // Track open/close braces to find nesting
  // A bit simplistic but better for O(n^x) detection
  lines.forEach(line => {
    const trimmed = line.trim();
    
    // Check for loops
    const hasLoop = /(for\s*\([^;]*;[^;]*;[^)]*\)|while\s*\(|\.map\(|\.forEach\(|\.filter\()/.test(trimmed);
    
    if (hasLoop) {
      currentDepth++;
      maxLoopDepth = Math.max(maxLoopDepth, currentDepth);
    }
    
    // Check for closing braces for simple block tracking
    if (trimmed.includes('}') && currentDepth > 0) {
      currentDepth--;
    }
  });

  if (maxLoopDepth >= 3) return 'O(n³)';
  if (maxLoopDepth === 2) return 'O(n²)';
  if (maxLoopDepth === 1) return 'O(n)';
  return 'O(1)';
};
