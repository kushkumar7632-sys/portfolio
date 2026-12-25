import React from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function NotFound({ onGoHome, homeHref = './' }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-slate-50 dark:bg-navy-950 bg-grid-pattern">
      <div className="max-w-md w-full text-center p-8 rounded-2xl bg-white/90 dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-5">
          <Terminal className="w-6 h-6" />
        </div>
        <p className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          HTTP 404
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          The route you requested does not exist on this portfolio. Return to the main page to view projects, skills, and contact details.
        </p>
        <a
          href={homeHref}
          onClick={(e) => {
            if (onGoHome) {
              e.preventDefault();
              onGoHome();
            }
          }}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </a>
      </div>
    </main>
  );
}
