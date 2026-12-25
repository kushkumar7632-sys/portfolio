import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { useGitHubData } from '../hooks/useGitHubData';

const INITIAL_REPO_COUNT = 6;

const LANG_COLORS = {
  Blade: 'bg-rose-500',
  PHP: 'bg-indigo-400',
  'C++': 'bg-blue-500',
  JavaScript: 'bg-amber-400',
  HTML: 'bg-orange-500',
  CSS: 'bg-sky-500',
  Python: 'bg-emerald-500',
};

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

function describeEvent(ev) {
  const repoName = ev.repo?.name?.replace(`${profileData.social.githubUsername}/`, '') || 'repository';
  switch (ev.type) {
    case 'PushEvent': {
      const count = ev.payload?.size || ev.payload?.commits?.length;
      return count ? `Pushed ${count} commit(s) to ${repoName}` : `Pushed updates to ${repoName}`;
    }
    case 'CreateEvent':
      return `Created ${ev.payload?.ref_type || 'resource'} in ${repoName}`;
    case 'WatchEvent':
      return `Starred ${ev.repo?.name || repoName}`;
    case 'ForkEvent':
      return `Forked ${ev.repo?.name || repoName}`;
    default:
      return `${ev.type.replace('Event', '')} on ${repoName}`;
  }
}

export default function GitHubSection() {
  const { loading, error, profile, repos, events, retry } = useGitHubData(
    profileData.social.githubUsername
  );
  const [showAllRepos, setShowAllRepos] = useState(false);

  const visibleRepos = showAllRepos ? repos : repos.slice(0, INITIAL_REPO_COUNT);
  const hasMoreRepos = repos.length > INITIAL_REPO_COUNT;

  return (
    <section
      id="github"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-navy-900/40 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            kicker="04 / Open Source & Code"
            title="GitHub Profile & Repositories"
            description="Live public repository data fetched directly from the official GitHub REST API."
            className="mb-0"
          />
          <a
            href={profileData.social.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity shrink-0"
          >
            <Github className="w-4 h-4" />
            @{profileData.social.githubUsername}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-40 rounded-2xl bg-white dark:bg-navy-900/80 border border-slate-200 dark:border-slate-800 p-5 animate-pulse"
              >
                <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
                <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                <div className="h-3 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Fallback when API unavailable / rate-limited */}
        {!loading && error && (
          <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-8 text-center">
            <AlertCircle className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Live GitHub Feed Temporarily Unavailable
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              {error}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Retry
              </button>
              <a
                href={profileData.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                Visit GitHub Profile
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Live Data */}
        {!loading && !error && (
          <div className="space-y-8">
            {/* Profile Summary Strip */}
            {profile && (
              <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  {profile.avatar_url && (
                    <img
                      src={profile.avatar_url}
                      alt={profile.login}
                      className="w-14 h-14 rounded-full border border-indigo-500/40 object-cover"
                    />
                  )}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {profile.name || profile.login}
                    </h3>
                    {profile.bio && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 max-w-xl">
                        {profile.bio}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {profile.public_repos}
                    </span>{' '}
                    <span className="text-slate-500 dark:text-slate-400 text-xs">Public Repos</span>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {profile.followers}
                    </span>{' '}
                    <span className="text-slate-500 dark:text-slate-400 text-xs">Followers</span>
                  </div>
                </div>
              </div>
            )}

            {/* Repositories Grid */}
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-5 hover:border-indigo-500/50 transition-all shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <FolderGit2 className="w-4 h-4 text-indigo-500 shrink-0" />
                          <h4 className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {repo.name}
                          </h4>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 shrink-0 mt-1" />
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${LANG_COLORS[repo.language] || 'bg-indigo-500'}`}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                      <span className="text-[11px]">{formatDate(repo.updated_at)}</span>
                    </div>
                  </a>
                ))}
              </div>

              {hasMoreRepos && (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllRepos((prev) => !prev)}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {showAllRepos
                      ? 'Show fewer repositories'
                      : `Show all ${repos.length} repositories`}
                  </button>
                </div>
              )}
            </div>

            {/* Recent Public Activity & Contributions Note */}
            <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Recent Public GitHub Activity
                  </h3>
                </div>
                <a
                  href={`${profileData.social.githubUrl}?tab=overview`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  View contribution graph on GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {events.length > 0 ? (
                <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {events.map((ev) => (
                    <li
                      key={ev.id}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <span className="text-slate-700 dark:text-slate-300">
                        {describeEvent(ev)}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
                        {formatDate(ev.created_at)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No recent public events returned in the 90-day GitHub REST event window. Visit the GitHub profile above to view the full contribution calendar.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
