import { useCallback, useEffect, useState } from 'react';

const CACHE_KEY = 'gh_portfolio_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function useGitHubData(username) {
  const [reloadCount, setReloadCount] = useState(0);
  const [state, setState] = useState({
    loading: true,
    error: null,
    profile: null,
    repos: [],
    events: [],
  });

  const retry = useCallback(() => {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore storage clear errors
    }
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setReloadCount((c) => c + 1);
  }, []);

  useEffect(() => {
    if (!username) {
      setState({ loading: false, error: 'GitHub username not configured.', profile: null, repos: [], events: [] });
      return;
    }

    if (reloadCount === 0) {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached.username === username && Date.now() - cached.timestamp < CACHE_TTL_MS) {
            setState({
              loading: false,
              error: null,
              profile: cached.profile,
              repos: cached.repos,
              events: cached.events,
            });
            return;
          }
        }
      } catch {
        // Ignore cache read failures
      }
    }

    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { headers, signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
            headers,
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=12`, {
            headers,
            signal: controller.signal,
          }),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          const msg =
            profileRes.status === 403 || reposRes.status === 403
              ? 'GitHub API public rate limit reached. Please view the full profile directly on GitHub.'
              : 'Unable to load live GitHub data right now.';
          throw new Error(msg);
        }

        const profile = await profileRes.json();
        const repos = await reposRes.json();
        const events = eventsRes.ok ? await eventsRes.json() : [];

        const cleanRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
        const cleanEvents = Array.isArray(events) ? events.slice(0, 6) : [];

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              username,
              timestamp: Date.now(),
              profile,
              repos: cleanRepos,
              events: cleanEvents,
            })
          );
        } catch {
          // Ignore cache write errors
        }

        setState({
          loading: false,
          error: null,
          profile,
          repos: cleanRepos,
          events: cleanEvents,
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          loading: false,
          error: err.message || 'Could not reach GitHub API.',
          profile: null,
          repos: [],
          events: [],
        });
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, [username, reloadCount]);

  return { ...state, retry };
}
