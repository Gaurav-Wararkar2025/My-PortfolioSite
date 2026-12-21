/* ==========================================================================
   LIVE GITHUB PUBLIC API SYNC — js/github.js
   Optional client-side fetch() to load real GitHub repos & folder URLs.
   Gracefully falls back to curated projects in config.js when offline.
   ========================================================================== */

window.GitHubSync = (() => {
  const PALETTES = [
    ['#e5b869', '#67d4e8', '#141822'],
    ['#67d4e8', '#e5b869', '#111a24'],
    ['#4cd495', '#67d4e8', '#101d1c'],
    ['#f2cf8a', '#e88b9c', '#1c1519'],
    ['#8ea8ff', '#67d4e8', '#121526']
  ];

  async function fetchUserRepos(username) {
    const clean = String(username || '').trim().replace(/^@/, '');
    if (!clean) throw new Error('Please enter a GitHub username.');

    const cacheKey = `gh_repos_${clean.toLowerCase()}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 5 * 60 * 1000) return parsed.data;
      }
    } catch {}

    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=updated&per_page=18`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );

    if (res.status === 404) throw new Error(`GitHub user "${clean}" was not found.`);
    if (res.status === 403) throw new Error('GitHub API rate limit reached — please try again shortly.');
    if (!res.ok) throw new Error(`GitHub API error (${res.status}).`);

    const repos = await res.json();
    const mapped = repos
      .filter((r) => !r.fork)
      .slice(0, 12)
      .map((r, i) => {
        const branch = r.default_branch || 'main';
        const folderUrl = `${r.html_url}/tree/${branch}`;
        const year = r.updated_at ? String(new Date(r.updated_at).getFullYear()) : '2026';
        const lang = r.language || 'Code';
        const category = /html|css|scss/i.test(lang)
          ? 'UI & Motion'
          : /javascript|typescript/i.test(lang)
          ? 'JavaScript'
          : 'Web Apps';
        const tech = Array.from(
          new Set([lang, ...(Array.isArray(r.topics) ? r.topics.slice(0, 3) : [])])
        );

        return {
          id: `gh-${r.name}`,
          title: r.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          category,
          year,
          status: r.stargazers_count > 0 ? `★ ${r.stargazers_count}` : 'Public Repo',
          featured: i < 3,
          palette: PALETTES[i % PALETTES.length],
          shortDesc: r.description || `Public GitHub repository written in ${lang}. Click to open the repository folder directly.`,
          fullDesc: r.description || `Live repository fetched directly from @${clean}'s GitHub profile (${r.full_name}). Default branch: ${branch}.`,
          tech,
          folderPath: `${r.full_name}/${branch}`,
          folderUrl,
          repoUrl: r.html_url,
          demoUrl: r.homepage || folderUrl,
          highlights: [
            `Primary language: ${lang}`,
            `Default branch: ${branch} · Stars: ${r.stargazers_count} · Forks: ${r.forks_count}`,
            `Last updated: ${r.updated_at ? new Date(r.updated_at).toLocaleDateString() : 'Recently'}`,
            'Fetched live from the public GitHub REST API'
          ],
          tree: `${r.name}/\n├── [default branch: ${branch}]\n├── Open full folder tree on GitHub\n└── ${r.html_url}`
        };
      });

    if (!mapped.length) throw new Error(`No public source repositories found for "${clean}".`);

    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: mapped }));
    } catch {}

    return mapped;
  }

  return { fetchUserRepos };
})();
