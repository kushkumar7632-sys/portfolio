import React from 'react';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { certifications, educationTimeline } from '../data/education';

export default function EducationSection() {
  const hasCertifications = certifications.length > 0;

  return (
    <section id="education" className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="05 / Education"
          title="Academic Background"
          description={
            hasCertifications
              ? 'Formal computer science education and verified certifications.'
              : 'Formal computer science and engineering education.'
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Timeline */}
          <div className={`${hasCertifications ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
            {educationTimeline.map((edu) => (
              <div
                key={edu.id}
                className="relative pl-7 border-l-2 border-indigo-500/40"
              >
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-slate-50 dark:ring-navy-950" />
                <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25">
                      {edu.status}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-indigo-500 shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        &bull; {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications & Achievements (shown only when verified entries exist) */}
          {hasCertifications && (
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 h-full">
                <div className="flex items-center gap-2.5 mb-4">
                  <Award className="w-5 h-5 text-indigo-500" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Certifications &amp; Achievements
                  </h3>
                </div>

                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800"
                    >
                      <p className="font-medium text-sm text-slate-900 dark:text-white">
                        {cert.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {cert.issuer} &bull; {cert.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
