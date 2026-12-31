import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github, RefreshCw } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

interface CachedGitHubData {
  timestamp: number;
  user: GitHubUser;
  repos: GitHubRepo[];
  events: GitHubEvent[];
}

const CACHE_KEY = 'oasis-github-cache-v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const FEATURED_REPOS = new Set(['campusly.ai', 'thecampsuly', 'what-did-i-miss', 'syntax']);

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1496447578,
    name: 'campusly.ai',
    description: 'Campusly — Student social platform with real-time messaging, Arena, events, and opportunities.',
    html_url: 'https://github.com/acharyaoasis66-create/campusly.ai',
    homepage: 'https://campusly-tsi.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-31T15:54:03Z',
    fork: false,
  },
  {
    id: 2,
    name: 'thecampsuly',
    description: 'Campusly Next.js App Router architecture backed by Supabase SSR and PostgreSQL.',
    html_url: 'https://github.com/acharyaoasis66-create/thecampsuly',
    homepage: 'https://the-campusly.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-07T17:56:15Z',
    fork: false,
  },
  {
    id: 3,
    name: 'syntax',
    description: 'Union Royale — Interactive play-money college fest casino night platform.',
    html_url: 'https://github.com/acharyaoasis66-create/syntax',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-04T08:20:16Z',
    fork: false,
  },
  {
    id: 4,
    name: 'what-did-i-miss',
    description:
      'An AI-powered conversation intelligence dashboard that helps you catch up on unread chats with privacy-first local analysis.',
    html_url: 'https://github.com/acharyaoasis66-create/what-did-i-miss',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-10-12T17:10:01Z',
    fork: false,
  },
];

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatEventLabel(event: GitHubEvent): string {
  switch (event.type) {
    case 'PushEvent':
      return 'Pushed updates to';
    case 'CreateEvent':
      return 'Created repository';
    case 'PullRequestEvent':
      return 'Pull request activity on';
    case 'IssuesEvent':
      return 'Issue activity on';
    case 'WatchEvent':
      return 'Starred';
    default:
      return 'Activity on';
  }
}

export const GitHubSection: React.FC = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const loadGitHub = useCallback(async (force = false) => {
    setLoading(true);
    setErrorMsg(null);

    if (!force) {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedGitHubData;
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.repos?.length) {
            setUser(parsed.user);
            setRepos(parsed.repos);
            setEvents(parsed.events || []);
            setUsingFallback(false);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Proceed with live fetch
      }
    }

    const base = `https://api.github.com/users/${PORTFOLIO_CONFIG.githubUsername}`;
    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(base),
        fetch(`${base}/repos?per_page=100&sort=updated`),
        fetch(`${base}/events/public?per_page=8`),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        const rateLimited = userRes.status === 403 || reposRes.status === 403;
        throw new Error(
          rateLimited
            ? 'GitHub API rate limit reached — showing verified snapshot.'
            : 'Live GitHub data is temporarily unavailable — showing verified snapshot.'
        );
      }

      const userData = (await userRes.json()) as GitHubUser;
      const repoData = (await reposRes.json()) as GitHubRepo[];
      const eventData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

      const ownRepos = Array.isArray(repoData)
        ? repoData.filter((r) => !r.fork)
        : FALLBACK_REPOS;

      setUser(userData);
      setRepos(ownRepos);
      setEvents(Array.isArray(eventData) ? eventData.slice(0, 5) : []);
      setUsingFallback(false);

      try {
        const payload: CachedGitHubData = {
          timestamp: Date.now(),
          user: userData,
          repos: ownRepos,
          events: Array.isArray(eventData) ? eventData.slice(0, 5) : [],
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach GitHub API — showing verified snapshot.'
      );
      setRepos(FALLBACK_REPOS);
      setUser({
        login: PORTFOLIO_CONFIG.githubUsername,
        public_repos: FALLBACK_REPOS.length,
        followers: 0,
        following: 0,
        html_url: PORTFOLIO_CONFIG.githubUrl,
      });
      setEvents([]);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGitHub(false);
  }, [loadGitHub]);

  const languageSummary = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (!r.language) continue;
      counts.set(r.language, (counts.get(r.language) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const selectedRepos = useMemo(
    () => repos.filter((r) => FEATURED_REPOS.has(r.name)),
    [repos]
  );

  const otherRepos = useMemo(
    () => repos.filter((r) => !FEATURED_REPOS.has(r.name)),
    [repos]
  );

  return (
    <section
      id="github"
      className="py-20 sm:py-28 border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
              04 / Open Source
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[var(--text)]">
              GitHub Activity
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadGitHub(true)}
              disabled={loading}
              aria-label="Refresh GitHub repositories"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text)] text-[var(--bg)] text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5" />
              View Profile
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Summary meta row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-8 border-b border-[var(--border)]">
          <div>
            <p className="text-xs text-[var(--text-muted)]">Handle</p>
            <p className="mt-1 font-mono text-sm text-[var(--text)] truncate">
              @{PORTFOLIO_CONFIG.githubUsername}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Public Repositories</p>
            <p className="mt-1 font-mono tabular-nums text-lg font-medium text-[var(--text)]">
              {loading ? '—' : user?.public_repos ?? repos.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Primary Languages</p>
            <p className="mt-1 text-sm font-medium text-[var(--text)]">
              {loading
                ? 'Loading…'
                : languageSummary.length > 0
                ? languageSummary.map(([lang, count]) => `${lang} (${count})`).join(' · ')
                : 'TypeScript'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Data Source</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {usingFallback ? 'Verified snapshot' : 'Official GitHub API'}
            </p>
          </div>
        </div>

        {errorMsg && (
          <p className="mt-5 text-xs text-[var(--text-muted)]">{errorMsg}</p>
        )}

        {/* Loading skeletons */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl border border-[var(--border)] bg-[var(--surface)] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Repository Directory */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h3 className="text-xs font-medium text-[var(--text-muted)] mb-4">
                  Selected Repositories
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(selectedRepos.length > 0 ? selectedRepos : repos).map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm hover:border-[var(--border-strong)] transition-colors"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                            {repo.name}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                          {repo.description || 'Public repository by Oasis Acharya.'}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                        <span>{repo.language || 'Code'}</span>
                        <span className="font-mono tabular-nums">
                          Updated {formatDate(repo.pushed_at)}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {otherRepos.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-[var(--text-muted)] mb-3">
                    Additional Public Repositories
                  </h3>
                  <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                    {otherRepos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 py-3.5 group hover:text-[var(--accent)] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] truncate">
                            {repo.name}
                          </p>
                          {repo.description && (
                            <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                              {repo.description}
                            </p>
                          )}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] font-mono tabular-nums shrink-0">
                          {repo.language || ''} {formatDate(repo.pushed_at)}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Public Activity Stream */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-medium text-[var(--text-muted)] mb-4">
                Recent Public Activity
              </h3>
              {events.length > 0 ? (
                <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {events.map((event) => {
                    const shortName = event.repo.name.split('/')[1] || event.repo.name;
                    return (
                      <li key={event.id} className="py-3.5">
                        <p className="text-sm text-[var(--text-secondary)]">
                          {formatEventLabel(event)}{' '}
                          <a
                            href={`https://github.com/${event.repo.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                          >
                            {shortName}
                          </a>
                        </p>
                        <p className="mt-1 text-xs font-mono tabular-nums text-[var(--text-muted)]">
                          {formatDate(event.created_at)}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm">
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Browse commits, branches, and source code directly on GitHub.
                  </p>
                  <a
                    href={PORTFOLIO_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    Open GitHub profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
