import React from 'react';
import { Download, Eye, FileText, Mail, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';

export default function ResumeSection({ resumeStatus }) {
  const { resume, contact } = profileData;

  return (
    <section
      id="resume"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-navy-900/40 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <SectionHeading
          kicker="08 / Curriculum Vitae"
          title="Resume"
          description="Download or preview my latest resume for internship and software engineering opportunities."
        />

        <div className="rounded-2xl bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {profileData.name} &mdash; Software &amp; Laravel Developer
              </h3>
              {resumeStatus === 'available' ? (
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  PDF resume is ready to view in browser or download directly.
                </p>
              ) : (
                <div className="mt-1.5 space-y-1.5">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Resume PDF is not uploaded yet. To avoid serving a placeholder document, direct download will activate automatically once your real file is added.
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    Add your file at <code className="text-indigo-600 dark:text-indigo-400">public/assets/resume.pdf</code>
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {resumeStatus === 'available' ? (
              <>
                <a
                  href={resume.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  View Resume
                </a>
                <a
                  href={resume.filePath}
                  download={resume.downloadFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/20 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </>
            ) : (
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent('Resume Request - Kush Kumar')}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/20 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Request Resume via Email
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
