import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#050508]/85 p-4 backdrop-blur-md"
    >
      <div className="neon-modal w-full max-w-lg p-7 sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded border border-transparent text-slate-400 transition-all hover:rotate-90 hover:border-[#ff00e5]/40 hover:text-[#ff00e5]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="mb-1 text-[0.6rem] uppercase tracking-[4px] text-[#00f2ff]/70">
          {project.id} // PROJECT INSPECTOR
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <h2
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
            style={{ color: project.color }}
          >
            {project.name}
          </h2>
          {project.inProgress && (
            <span className="rounded border border-[#ff00e5]/30 bg-[#ff00e5]/10 px-2 py-0.5 text-[0.58rem] uppercase tracking-[2px] text-[#ff00e5]">
              In Progress
            </span>
          )}
        </div>

        <hr className="my-4 border-[#00f2ff]/15" />

        <p className="mb-5 font-sans text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[2px] border border-[#00f2ff]/25 bg-[#00f2ff]/5 px-3 py-1 text-[0.6rem] uppercase tracking-[2px] text-[#00f2ff]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
              rel={project.demoUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
              onClick={project.demoUrl.startsWith('#') ? onClose : undefined}
              className="neon-btn"
            >
              <span className="flex items-center gap-2">
                <ArrowUpRight className="h-3.5 w-3.5" />
                {project.demoLabel || 'Launch'}
              </span>
            </a>
          )}

          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={project.demoUrl ? 'neon-btn neon-btn--ghost' : 'neon-btn'}
          >
            <span className="flex items-center gap-2">
              <Github className="h-3.5 w-3.5" />
              GitHub Repository
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
