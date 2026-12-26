import { getPool } from '@/lib/db';
import { getGitHubProjects } from '@/lib/github';

const repoKey = (url: string) => url.toLowerCase().replace(/(\.git)?\/*$/, '');

export async function getPortfolio() {
  const db = getPool();
  const [projects, journey, education, insights, repos] = await Promise.all([
    db.query(
      `SELECT id, title, description, tags, category,
              repo_url AS "repoUrl", live_url AS "liveUrl", impact, icon
       FROM projects ORDER BY id`
    ),
    db.query('SELECT * FROM journey ORDER BY id'),
    db.query('SELECT * FROM education ORDER BY id'),
    db.query('SELECT * FROM insights ORDER BY id'),
    getGitHubProjects(),
  ]);

  // A hand-written entry for the same repository takes priority over the synced one
  const listed = new Set(projects.rows.map((project) => repoKey(project.repoUrl)));

  return {
    projects: [...projects.rows, ...repos.filter((repo) => !listed.has(repoKey(repo.repoUrl)))],
    journey: journey.rows,
    education: education.rows,
    insights: insights.rows,
  };
}

// Allowed tables and fields. Only these names are ever placed into SQL;
// submitted values are always passed as query parameters.
const ENTRY_TYPES = {
  project: {
    table: 'projects',
    columns: {
      title: 'title', description: 'description', tags: 'tags', category: 'category',
      repoUrl: 'repo_url', liveUrl: 'live_url', impact: 'impact', icon: 'icon',
    },
  },
  journey: {
    table: 'journey',
    columns: { role: 'role', company: 'company', location: 'location', duration: 'duration', description: 'description' },
  },
  education: {
    table: 'education',
    columns: { degree: 'degree', institution: 'institution', duration: 'duration', details: 'details' },
  },
  insight: {
    table: 'insights',
    columns: { title: 'title', date: 'date', tag: 'tag', url: 'url' },
  },
};

export type EntryType = keyof typeof ENTRY_TYPES;

export function isEntryType(type: unknown): type is EntryType {
  return typeof type === 'string' && Object.hasOwn(ENTRY_TYPES, type);
}

export async function addEntry(type: EntryType, data: Record<string, unknown>) {
  const { table, columns } = ENTRY_TYPES[type];
  const fields = Object.entries(columns).filter(([field]) => data[field] !== undefined);
  const names = fields.map(([, column]) => column).join(', ');
  const placeholders = fields.map((_, i) => `$${i + 1}`).join(', ');

  const result = await getPool().query(
    `INSERT INTO ${table} (${names}) VALUES (${placeholders}) RETURNING *`,
    fields.map(([field]) => data[field])
  );
  return result.rows[0];
}
