/**
 * Utility to fetch code from GitHub using the public API
 */
export const fetchRepoContents = async (repoUrl, token = '') => {
  const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
  
  try {
    // 1. Parsing the URL
    const cleanUrl = repoUrl.toLowerCase().trim().replace(/https?:\/\//, '').replace(/www\./, '');
    const regex = /github\.com\/([^/]+)\/([^/]+)/;
    const match = cleanUrl.match(regex);
    
    if (!match) throw new Error('Invalid GitHub URL format. Use: github.com/owner/repo');
    
    const owner = match[1];
    const repo = match[2].split('/')[0].split('?')[0].split('#')[0].replace(/\.git$/, '');
    
    console.log(`[GitHub Scan] Owner: ${owner}, Repo: ${repo}, Authenticated: ${!!token}`);
    
    // 2. Fetch Repo Metadata to get default branch
    const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });
    if (!repoRes.ok) {
        if (repoRes.status === 401) throw new Error('Invalid Personal Access Token.');
        if (repoRes.status === 403) throw new Error('GitHub API rate limit exceeded. Try adding a token.');
        if (repoRes.status === 404) throw new Error('Repository not found. Ensure it exists AND is public (or use a token).');
        throw new Error(`GitHub API Error (${repoRes.status}): ${repoRes.statusText}`);
    }
    const repoData = await repoRes.json();
    const branch = repoData.default_branch;

    // 3. Fetch Recursive Tree
    const treeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`, { headers });
    if (!treeRes.ok) throw new Error(`File tree error (${treeRes.status}). Large repos may have tree limits.`);
    const treeData = await treeRes.json();

    // 4. Filter Source Files
    const codeFiles = treeData.tree.filter(item => 
      item.type === 'blob' && 
      /\.(js|jsx|ts|tsx)$/.test(item.path) &&
      !item.path.includes('node_modules') &&
      !item.path.includes('test') &&
      !item.path.includes('.min.js')
    );

    if (codeFiles.length === 0) throw new Error('No JS/TS files found in this repository.');

    // 5. Fetch Content (top 5 files)
    const sortedFiles = codeFiles.sort((a,b) => {
        const aScore = a.path.startsWith('src/') ? 10 : 1;
        const bScore = b.path.startsWith('src/') ? 10 : 1;
        return bScore - aScore;
    }).slice(0, 5);

    const results = await Promise.all(sortedFiles.map(async file => {
       const fileUrl = token 
         ? `https://api.github.com/repos/${owner}/${repo}/contents/${file.path}?ref=${branch}`
         : `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${file.path}`;

       const fileRes = await fetch(fileUrl, { headers });
       if (!fileRes.ok) return `// Error fetching ${file.path}`;
       
       if (token) {
           const json = await fileRes.json();
           // Base64 decode for Unicode support
           const binString = atob(json.content.replace(/\s/g, ''));
           const bytes = new Uint8Array(binString.length);
           for (let i = 0; i < binString.length; i++) bytes[i] = binString.charCodeAt(i);
           const text = new TextDecoder().decode(bytes);
           return `// --- FILE: ${file.path} ---\n\n${text}`;
       } else {
           const text = await fileRes.text();
           return `// --- FILE: ${file.path} ---\n\n${text}`;
       }
    }));

    return {
        combinedCode: results.join('\n\n'),
        repoName: `${owner}/${repo}`,
        fileCount: results.length
    };

  } catch (error) {
    console.error('GitHub Sync Error:', error);
    throw error;
  }
};
