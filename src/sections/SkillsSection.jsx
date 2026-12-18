import React from 'react';
import { Code2, Layout, Server, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillCategories } from '../data/skills';

const ICON_MAP = {
  Layout,
  Server,
  Code2,
  Wrench,
};

const ACCENT_MAP = {
  indigo: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
  blue: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25',
  purple: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25',
  cyan: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25',
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-navy-900/40 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="02 / Technical Skills"
          title="Technologies & Engineering Toolkit"
          description="Core languages, frameworks, database systems, and developer tools I work with regularly."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            const accentStyle = ACCENT_MAP[category.accent] || ACCENT_MAP.indigo;

            return (
              <div
                key={category.id}
                className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 hover:border-indigo-500/40 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${accentStyle}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-850/90 border border-slate-200/80 dark:border-slate-800/90"
                    >
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
