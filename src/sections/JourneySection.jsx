import React from 'react';
import { Briefcase, Compass } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { developmentJourney, internships } from '../data/education';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-navy-900/40 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="06 / Progression & Readiness"
          title="My Development Journey"
          description="How I progressed from programming fundamentals to building full-stack Laravel applications."
        />

        {/* Journey Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {developmentJourney.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 hover:border-indigo-500/40 transition-colors shadow-sm flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  STEP {item.step}
                </span>
                <Compass className="w-4 h-4 text-slate-400" />
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                {item.description}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-navy-850 text-slate-600 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Separate Internships & Experience Subsection */}
        <div className="mt-10 rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Internships &amp; Experience
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Industry experience &amp; internship availability
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="self-start sm:self-auto px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              Discuss an Internship
            </a>
          </div>

          {internships.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {internships.map((role) => (
                <div
                  key={`${role.company}-${role.period}`}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800"
                >
                  <p className="font-semibold text-slate-900 dark:text-white">{role.title}</p>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {role.company} &bull; {role.period}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    {role.summary}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Currently a 3rd-semester B.Tech CSE student focused on building practical full-stack projects and actively seeking Software Development, Laravel, or Full-Stack Web Development internship opportunities. Verified internship experiences will be listed here as they are completed.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
