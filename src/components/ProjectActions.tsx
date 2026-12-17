import React from 'react';
import { ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';

interface ProjectActionLinksProps {
  githubUrl?: string;
  liveUrl?: string;
  githubLabel?: string;
  onCaseStudy?: () => void;
  caseStudyLabel?: string;
  size?: 'sm' | 'md';
}

/**
 * Shared interactive action links for project cards and case-study modals
 * with tactile lift, color-inversion hover states, and directional arrow motion.
 */
export const ProjectActionLinks: React.FC<ProjectActionLinksProps> = ({
  githubUrl,
  liveUrl,
  githubLabel = 'GitHub',
  onCaseStudy,
  caseStudyLabel = 'Case Study',
  size = 'sm',
}) => {
  const padClass = size === 'md' ? 'px-4 py-2 rounded-xl' : 'px-3 py-1.5 rounded-xl';

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 w-full">
      <div className="flex flex-wrap items-center gap-2">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/gh relative z-10 inline-flex items-center gap-1.5 ${padClass} bg-white border border-stone-200 text-stone-700 text-xs font-semibold shadow-2xs transition-all duration-200 hover:bg-stone-900 hover:text-white hover:border-stone-900 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(28,25,23,0.45)] active:translate-y-0`}
          >
            <Code2 className="w-3.5 h-3.5 text-stone-500 group-hover/gh:text-indigo-300 transition-colors" />
            <span>{githubLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover/gh:text-white group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 transition-all duration-200" />
          </a>
        )}

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/live relative z-10 inline-flex items-center gap-1.5 ${padClass} bg-indigo-50/90 border border-indigo-200 text-indigo-700 text-xs font-semibold shadow-2xs transition-all duration-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(79,70,229,0.55)] active:translate-y-0`}
          >
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 group-hover/live:animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 group-hover/live:bg-emerald-300 transition-colors" />
            </span>
            <span>Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500 group-hover/live:text-white group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 transition-all duration-200" />
          </a>
        )}
      </div>

      {onCaseStudy && (
        <button
          type="button"
          onClick={onCaseStudy}
          className="group/cs relative z-10 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 cursor-pointer"
        >
          <span>{caseStudyLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/cs:translate-x-0.5 transition-transform duration-200" />
        </button>
      )}
    </div>
  );
};
