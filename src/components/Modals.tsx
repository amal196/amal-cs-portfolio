import React, { useEffect } from 'react';
import { CORE_STACK, EDUCATION, PROFILE, ProjectItem } from '../data/portfolio';
import { ProjectActionLinks } from './ProjectActions';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Case-study modal displaying project overview, key architecture highlights, and stack.
 */
export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-950/35 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-lg w-full p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-mono text-indigo-600">{project.badge}</span>
            <h3 id="project-modal-title" className="text-lg font-semibold text-stone-950 mt-0.5">
              {project.name} — {project.subtitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-medium cursor-pointer transition-colors"
          >
            Close ✕
          </button>
        </div>

        {project.screenshot && (
          <div className="rounded-2xl border border-stone-200/80 overflow-hidden bg-stone-50 shadow-xs">
            <img
              src={project.screenshot}
              alt={`${project.name} application screenshot`}
              className="w-full max-h-56 object-cover object-top"
            />
          </div>
        )}

        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{project.description}</p>

        <div className="rounded-2xl bg-stone-50 border border-stone-200/70 p-4 space-y-2">
          <div className="text-xs font-semibold text-stone-900">Key Highlights</div>
          <ul className="space-y-1.5 text-xs text-stone-600">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold mt-0.5">›</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-2 border-t border-stone-100">
          <ProjectActionLinks
            githubUrl={project.githubUrl || PROFILE.githubUrl}
            githubLabel={project.githubUrl ? 'View Repository' : 'GitHub Profile'}
            liveUrl={project.liveUrl}
            size="md"
          />
        </div>
      </div>
    </div>
  );
};

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

/**
 * Visitor-ready Resume Snapshot modal with direct PDF download or quick contact actions.
 */
export const CvModal: React.FC<CvModalProps> = ({ open, onClose, onNotify }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    try {
      const res = await fetch(`/${PROFILE.cvFilename}`, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = `/${PROFILE.cvFilename}`;
        link.download = PROFILE.cvFilename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        onClose();
        onNotify(`Downloading ${PROFILE.cvFilename}`);
        return;
      }
    } catch {
      // Fallback below
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    onNotify(`Email copied (${PROFILE.email}) — request latest CV PDF anytime`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-950/35 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-md w-full p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600">
              Curriculum Vitae Snapshot
            </span>
            <h3 id="cv-modal-title" className="text-lg font-semibold text-stone-950 mt-0.5">
              {PROFILE.name} — {PROFILE.role}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-medium cursor-pointer transition-colors"
          >
            Close ✕
          </button>
        </div>

        <div className="space-y-3 text-xs text-stone-600">
          <div className="rounded-2xl bg-stone-50 border border-stone-200/70 p-3.5 space-y-1.5">
            <div className="font-semibold text-stone-900">Education</div>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="flex items-center justify-between gap-2">
                <span className="font-medium text-stone-800">{edu.degree}</span>
                <span className="text-stone-500">{edu.institution}</span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-stone-50 border border-stone-200/70 p-3.5 space-y-2">
            <div className="font-semibold text-stone-900">Core Stack</div>
            <div className="flex flex-wrap gap-1.5">
              {CORE_STACK.slice(0, 8).map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownload}
            className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Download CV PDF ↗
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 rounded-xl border border-stone-200 hover:border-indigo-300 text-stone-800 text-xs font-semibold text-center transition-colors"
          >
            LinkedIn Profile ↗
          </a>
        </div>
      </div>
    </div>
  );
};
