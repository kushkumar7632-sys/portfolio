import React from 'react';

export default function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  className = 'mb-12',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {kicker && (
        <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2.5">
          {kicker}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
