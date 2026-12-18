import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="01 / About Me"
          title="Engineering practical software from fundamentals to full-stack."
          description="Focused on backend architecture, relational databases, and clean user interfaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
            {profileData.about.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Professional Information Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-4">
              Developer Profile
            </h3>
            <dl className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {profileData.about.infoPanel.map((item) => (
                <div key={item.label} className="py-3 flex items-start justify-between gap-4 text-sm">
                  <dt className="text-slate-500 dark:text-slate-400 shrink-0">{item.label}</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
