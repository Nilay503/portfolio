import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Eye,
  Github,
  LayoutGrid,
  Library,
  Play,
  Send,
  Star,
  Terminal,
} from 'lucide-react';
import { FILTER_OPTIONS, PROFILE, PROJECTS } from '../data/portfolioData';

function getActionIcon(label) {
  switch (label) {
    case 'Demo':
    case 'Play Demo':
    case 'Live':
      return <Play className="h-3.5 w-3.5" />;
    case 'Try It':
      return <Bot className="h-3.5 w-3.5" />;
    default:
      return <ArrowUpRight className="h-3.5 w-3.5" />;
  }
}

function ProjectActionButtons({ project, onSelectProject, onNavigate }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
          rel={project.demoUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
          onClick={
            project.demoUrl.startsWith('#')
              ? (e) => {
                  e.preventDefault();
                  onNavigate('home');
                }
              : undefined
          }
          className="inline-flex items-center gap-1.5 rounded-[2px] border px-4 py-2 text-[0.65rem] uppercase tracking-[2px] transition-all hover:opacity-90"
          style={{
            borderColor: `${project.color}55`,
            color: project.color,
            backgroundColor: `${project.color}12`,
          }}
        >
          {getActionIcon(project.demoLabel)}
          {project.demoLabel}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="inline-flex items-center gap-1.5 rounded-[2px] border px-4 py-2 text-[0.65rem] uppercase tracking-[2px] transition-all hover:opacity-90"
          style={{
            borderColor: `${project.color}55`,
            color: project.color,
            backgroundColor: `${project.color}12`,
          }}
        >
          <Eye className="h-3.5 w-3.5" />
          {project.demoLabel}
        </button>
      )}

      <a
        href={project.codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/15 px-4 py-2 text-[0.65rem] uppercase tracking-[2px] text-slate-300 transition-all hover:border-white/35 hover:text-white"
      >
        <Github className="h-3.5 w-3.5" />
        Code
      </a>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('shelf'); // 'shelf' | 'grid'
  const [shelfSelectedId, setShelfSelectedId] = useState(PROJECTS[0].id);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    if (filteredProjects.length > 0) {
      setShelfSelectedId(filteredProjects[0].id);
    }
  }, [activeFilter, filteredProjects]);

  const shelfActiveProject = useMemo(
    () => filteredProjects.find((p) => p.id === shelfSelectedId) || filteredProjects[0],
    [filteredProjects, shelfSelectedId]
  );

  const count = filteredProjects.length;

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-16 border-t border-[#00f2ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + View Switcher */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
              // github.com/Nilay503 · {count} / {PROJECTS.length} repos
            </p>
            <h2 className="mb-2 text-3xl font-extrabold tracking-[-1.5px] text-slate-200 sm:text-5xl">
              MY <span className="glitch" data-text="WORK">WORK</span>
            </h2>
            <p className="font-sans text-sm tracking-[1px] text-slate-400">
              Browse the game-cartridge shelf or switch to the full card grid.
            </p>
          </div>

          <div className="inline-flex rounded-[3px] border border-[#00f2ff]/20 bg-[#0a0a14]/90 p-1">
            <button
              type="button"
              onClick={() => setViewMode('shelf')}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[0.62rem] uppercase tracking-[2px] transition-all ${
                viewMode === 'shelf'
                  ? 'bg-[#ff00e5]/15 text-[#ff00e5] shadow-[0_0_12px_rgba(255,0,229,0.2)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Library className="h-3 w-3" />
              Game Shelf
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[0.62rem] uppercase tracking-[2px] transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#00f2ff]/15 text-[#00f2ff] shadow-[0_0_12px_rgba(0,242,255,0.2)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              Grid
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`border px-4 py-1.5 text-[0.65rem] uppercase tracking-[2px] transition-all ${
                  isActive
                    ? 'border-[#00f2ff] bg-[#00f2ff]/[0.08] text-[#00f2ff] shadow-[0_0_16px_rgba(0,242,255,0.12)]'
                    : 'border-white/10 bg-transparent text-slate-400 hover:border-[#00f2ff]/50 hover:text-[#00f2ff]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {count === 0 && (
          <div className="py-12 text-center">
            <p className="text-xs tracking-[2px] text-slate-500">
              // no matching projects found
            </p>
          </div>
        )}

        {/* ===== GAME BOOKSHELF (SPINE LIBRARY) ===== */}
        {count > 0 && viewMode === 'shelf' && (
          <div className="space-y-8">
            <div className="rounded-[4px] border border-[#ff00e5]/20 bg-[#070812]/90 p-4 sm:p-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[0.6rem] uppercase tracking-[3px] text-slate-400">
                <span>// ARCADE_ARCHIVE · SELECT A GAME SPINE</span>
                <span className="text-[#ff00e5]">
                  <span className="sm:hidden">SWIPE · </span>
                  {count} CARTRIDGES
                </span>
              </div>

              <div className="flex flex-nowrap items-end gap-3 overflow-x-auto pb-3 pt-4 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0 sm:gap-4">
                {filteredProjects.map((project, idx) => {
                  const isSelected = shelfActiveProject?.id === project.id;
                  const heights = ['h-48 sm:h-56', 'h-52 sm:h-64', 'h-48 sm:h-60', 'h-48 sm:h-56', 'h-52 sm:h-64'];
                  const spineHeight = heights[idx % heights.length];

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setShelfSelectedId(project.id)}
                      onDoubleClick={() => onSelectProject(project)}
                      className={`group relative flex ${spineHeight} w-14 shrink-0 flex-col items-center justify-between rounded-t-[4px] border px-1.5 py-3.5 transition-all duration-300 sm:w-16 ${
                        isSelected
                          ? '-translate-y-4 scale-[1.04] bg-[#111328]'
                          : 'border-white/15 bg-[#0b0c18] hover:-translate-y-3 hover:border-white/40'
                      }`}
                      style={{
                        borderColor: isSelected ? project.color : undefined,
                        boxShadow: isSelected
                          ? `0 12px 30px ${project.color}35, inset 0 0 18px ${project.color}15`
                          : '0 8px 18px rgba(0,0,0,0.45)',
                      }}
                    >
                      <div className="flex w-full flex-col items-center gap-1.5">
                        <span
                          className="h-2 w-8 rounded-full"
                          style={{
                            backgroundColor: project.color,
                            boxShadow: `0 0 10px ${project.color}`,
                          }}
                        />
                        <span className="text-[0.52rem] tracking-[2px] text-slate-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <span
                        className="spine-text max-h-36 overflow-hidden text-ellipsis whitespace-nowrap text-xs font-extrabold tracking-[2px]"
                        style={{ color: isSelected ? project.color : '#e2e8f0' }}
                      >
                        {project.name}
                      </span>

                      <span
                        className="w-full truncate rounded-[2px] border px-1 py-0.5 text-center text-[0.46rem] uppercase tracking-[1px]"
                        style={{
                          borderColor: `${project.color}35`,
                          color: project.color,
                          backgroundColor: `${project.color}0f`,
                        }}
                      >
                        {project.tags[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-1 h-2.5 w-full rounded-b-[4px] border-t border-[#00f2ff]/40 bg-gradient-to-r from-[#00f2ff]/20 via-[#ff00e5]/25 to-[#39ff14]/20 shadow-[0_6px_25px_rgba(0,242,255,0.18)]" />
            </div>

            {shelfActiveProject && (
              <div
                className="terminal-card p-6 sm:p-7"
                style={{ borderColor: `${shelfActiveProject.color}45` }}
              >
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                      <span className="text-[0.58rem] uppercase tracking-[3px] text-slate-500">
                        // PULLED FROM SHELF · {shelfActiveProject.id}
                      </span>
                      {shelfActiveProject.featured && (
                        <span
                          className="inline-flex items-center gap-1 border px-2 py-0.5 text-[0.52rem] uppercase tracking-[2px]"
                          style={{
                            borderColor: `${shelfActiveProject.color}40`,
                            color: shelfActiveProject.color,
                            backgroundColor: `${shelfActiveProject.color}12`,
                          }}
                        >
                          <Star className="h-2.5 w-2.5 fill-current" />
                          Featured
                        </span>
                      )}
                    </div>
                    <h3
                      className="mb-2 text-2xl font-extrabold tracking-tight"
                      style={{ color: shelfActiveProject.color }}
                    >
                      {shelfActiveProject.name}
                    </h3>
                    <p className="mb-4 font-sans text-sm leading-relaxed text-slate-300">
                      {shelfActiveProject.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {shelfActiveProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[2px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <ProjectActionButtons
                      project={shelfActiveProject}
                      onSelectProject={onSelectProject}
                      onNavigate={onNavigate}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== GRID VIEW ===== */}
        {count > 0 && viewMode === 'grid' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group relative flex h-full flex-col overflow-hidden border border-white/[0.07] bg-[#0a0a14]/90 transition-all duration-300 hover:-translate-y-2 hover:border-[#00f2ff]/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_35px_rgba(0,242,255,0.07)]"
              >
                <div
                  className="h-[3px] w-full"
                  style={{ background: project.accentGradient }}
                />

                {project.featured && (
                  <span
                    className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 border px-2.5 py-0.5 text-[0.55rem] uppercase tracking-[2px]"
                    style={{
                      borderColor: `${project.color}38`,
                      color: project.color,
                      backgroundColor: `${project.color}12`,
                    }}
                  >
                    <Star className="h-2.5 w-2.5 fill-current" />
                    Featured
                  </span>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-1.5 text-[0.58rem] uppercase tracking-[4px] text-slate-500">
                    {project.id}
                  </div>
                  <h3
                    className="mb-1 text-lg font-extrabold tracking-tight"
                    style={{ color: project.color }}
                  >
                    {project.name}
                  </h3>

                  {project.inProgress && (
                    <div className="mb-2 inline-flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-[1px] text-[#ff00e5]">
                      <Terminal className="h-3 w-3" />
                      currently working...
                    </div>
                  )}

                  <p className="mt-1 mb-5 font-sans text-[0.84rem] leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={tag}
                        className="border px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[2px]"
                        style={
                          idx === 0
                            ? {
                                borderColor: `${project.color}38`,
                                color: project.color,
                                backgroundColor: `${project.color}0a`,
                              }
                            : {
                                borderColor: 'rgba(255,255,255,0.1)',
                                color: '#94a3b8',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                              }
                        }
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <ProjectActionButtons
                      project={project}
                      onSelectProject={onSelectProject}
                      onNavigate={onNavigate}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-btn"
          >
            <span className="flex items-center gap-2">
              <Github className="h-3.5 w-3.5" />
              See All on GitHub
            </span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="neon-btn neon-btn--ghost"
          >
            <span className="flex items-center gap-2">
              <Send className="h-3.5 w-3.5" />
              Hire Me
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
