// Public repositories tagged with TOPIC appear in the portfolio automatically.
const USERNAME = 'omkargutal';
const TOPIC = 'portfolio';
const ONE_HOUR = 3600;

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  private: boolean;
}

// Checked in order, so a repository lands in the first category it matches
const CATEGORIES = [
  { category: 'NLP & GenAI', icon: 'BrainCircuit', topics: ['nlp', 'genai', 'generative-ai', 'llm', 'rag'] },
  { category: 'Deep Learning', icon: 'Activity', topics: ['deep-learning'] },
  { category: 'Machine Learning', icon: 'Network', topics: ['machine-learning', 'mlops', 'data-science'] },
];

function toProject(repo: Repo) {
  const topics = (repo.topics ?? []).filter((topic) => topic !== TOPIC);
  const match = CATEGORIES.find((c) => c.topics.some((topic) => topics.includes(topic)));

  return {
    id: -repo.id, // negative, so it never collides with a database id
    title: repo.name.split(/[-_]+/).filter(Boolean).join(' '),
    description: repo.description ?? '',
    tags: topics.length ? topics : [repo.language].filter((tag): tag is string => Boolean(tag)),
    category: match?.category ?? 'Other',
    repoUrl: repo.html_url,
    liveUrl: repo.homepage?.startsWith('http') ? repo.homepage : '',
    impact: [] as string[],
    icon: match?.icon ?? 'Code2',
  };
}

// Returns an empty list if GitHub is unavailable, so the rest of the site still loads
export async function getGitHubProjects() {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  // Optional: raises GitHub's rate limit
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const repos: Repo[] = [];
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100&page=${page}`,
        { headers, next: { revalidate: ONE_HOUR } }
      );
      if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
      const batch: Repo[] = await res.json();
      repos.push(...batch);
      if (batch.length < 100) break;
    }
    return repos.filter((repo) => !repo.private && repo.topics?.includes(TOPIC)).map(toProject);
  } catch (error) {
    console.error('GitHub sync failed:', error);
    return [];
  }
}
