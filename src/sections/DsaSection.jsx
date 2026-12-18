import React from 'react';
import { Braces, CheckSquare, ExternalLink, Github, Terminal } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';

export default function DsaSection() {
  const { dsa, social } = profileData;

  return (
    <section id="dsa" className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="07 / Problem Solving"
          title="DSA & Algorithmic Practice"
          description="Strengthening core computer science fundamentals through consistent problem solving in C++."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Profile & Repo Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Braces className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Coding Profiles &amp; Solutions
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Primary DSA Language: {dsa.primaryLanguage}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              I maintain a public GitHub repository documenting my LeetCode solutions in C++ alongside clean complexity notes and pattern-based practice.
            </p>

            {/* Verified GitHub LeetCode Repo */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Verified Repository
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {dsa.primaryLanguage}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white break-all">
                {dsa.leetcodeRepoName}
              </p>
              <a
                href={dsa.leetcodeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
              >
                <Github className="w-3.5 h-3.5" />
                Browse Solutions on GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* LeetCode Profile Placeholder */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  LeetCode Profile
                </span>
                <Terminal className="w-3.5 h-3.5 text-slate-400" />
              </div>

              {social.leetcodeUrl ? (
                <a
                  href={social.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Open LeetCode Profile
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  LeetCode profile URL placeholder — set{' '}
                  <code className="font-mono text-indigo-600 dark:text-indigo-400">
                    social.leetcodeUrl
                  </code>{' '}
                  in <code className="font-mono">src/data/profile.js</code> to enable the direct profile link.
                </p>
              )}
            </div>
          </div>

          {/* Right Core Topics Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dsa.topics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-5 hover:border-indigo-500/40 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <CheckSquare className="w-4 h-4 text-indigo-500 shrink-0" />
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                    {topic.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {topic.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
