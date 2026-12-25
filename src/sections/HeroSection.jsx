import React from 'react';
import { ArrowRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import { profileData } from '../data/profile';

export default function HeroSection({ resumeStatus }) {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex items-center py-16 sm:py-20 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-medium tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {profileData.heroBadge}
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                {profileData.heroHeading}
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-indigo-600 dark:text-indigo-400">
                {profileData.heroTitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {profileData.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              {resumeStatus === 'available' ? (
                <a
                  href={profileData.resume.filePath}
                  download={profileData.resume.downloadFileName}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-navy-900/80 text-slate-800 dark:text-slate-100 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-navy-900/80 text-slate-800 dark:text-slate-100 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  Resume Status
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profileData.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/70 dark:bg-navy-900/70 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>

              {profileData.social.linkedinUrl && (
                <a
                  href={profileData.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/70 dark:bg-navy-900/70 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              )}

              <a
                href={profileData.social.email}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/70 dark:bg-navy-900/70 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </div>

          {/* Right Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500/40 via-blue-500/30 to-purple-500/40 blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500 via-blue-500 to-purple-500 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-navy-900 border-2 border-navy-950">
                  <img
                    src={profileImg}
                    alt={`${profileData.name} portrait`}
                    width={320}
                    height={320}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
