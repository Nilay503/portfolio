import { useEffect, useRef, useState } from 'react';
import { GraduationCap, LayoutGrid, Send } from 'lucide-react';
import { EXPERIENCE, PROFILE, SKILLS, STATS, TECH_BADGES } from '../data/portfolioData';

export default function AboutSection({ onNavigate }) {
  const skillsRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSkillsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative z-10 scroll-mt-16 border-t border-[#00f2ff]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="mb-1.5 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
            // sys.load(&quot;profile.json&quot;)
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-[-1.5px] text-slate-200 sm:text-5xl">
            ABOUT <span className="glitch" data-text="ME">ME</span>
          </h2>
          <p className="font-sans text-sm tracking-[1px] text-slate-400">
            Building things that matter, one commit at a time.
          </p>
        </div>

        {/* Top Row: Terminal Bio + Stats */}
        <div className="mb-12 grid gap-6 sm:mb-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="terminal-card scanlines h-full">
              <div className="flex items-center gap-2 border-b border-[#00f2ff]/10 bg-[#00f2ff]/[0.06] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[0.65rem] tracking-[2px] text-slate-500">
                  profile.json
                </span>
              </div>

              <div className="relative z-10 p-5 sm:p-6">
                <pre className="whitespace-pre-wrap break-words text-[0.72rem] leading-[1.85] text-slate-500 sm:overflow-x-auto sm:whitespace-pre sm:text-xs">
                  <span className="text-[#00f2ff]">{'{'}</span>
                  {'\n'}  <span className="text-[#ff00e5]">&quot;name&quot;</span>:{'     '}
                  <span className="text-[#39ff14]">&quot;{PROFILE.name}&quot;</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;role&quot;</span>:{'     '}
                  <span className="text-[#39ff14]">&quot;{PROFILE.role}&quot;</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;stack&quot;</span>:{'    '}
                  <span className="text-slate-200">{JSON.stringify(PROFILE.stack)}</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;location&quot;</span>:{' '}
                  <span className="text-[#39ff14]">&quot;{PROFILE.location}&quot;</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;status&quot;</span>:{'   '}
                  <span className="text-[#39ff14]">&quot;{PROFILE.status}&quot;</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;interests&quot;</span>:{' '}
                  <span className="text-slate-200">{JSON.stringify(PROFILE.interests)}</span>,
                  {'\n'}  <span className="text-[#ff00e5]">&quot;coffee&quot;</span>:{'   '}
                  <span className="text-[#a855f7]">{String(PROFILE.coffee)}</span>
                  {'\n'}
                  <span className="text-[#00f2ff]">{'}'}</span>
                </pre>

                <hr className="my-5 border-[#00f2ff]/10" />

                <p className="font-sans text-sm leading-[1.8] text-slate-400">
                  I&apos;m a developer with a passion for building{' '}
                  <span className="text-[#00f2ff]">{PROFILE.bioHighlight}</span> and solving
                  real-world problems. I&apos;m exploring new things and learning every day. When
                  I&apos;m not shipping code, I&apos;m exploring new technologies, experimenting
                  with AI integrations, and constantly pushing myself to improve. Feel free to
                  reach out to discuss potential collaborations.
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="stat-card px-4 py-6 text-center">
                  <div
                    className="text-3xl font-extrabold tracking-[-1px] sm:text-4xl"
                    style={{
                      color: stat.color,
                      textShadow: `0 0 20px ${stat.color}99`,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[0.6rem] uppercase tracking-[2.5px] text-slate-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Skills + Timeline */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Tech Stack */}
          <div ref={skillsRef} className="min-w-0 lg:col-span-5">
            <p className="mb-1 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
              // skills.map()
            </p>
            <h3 className="mb-6 text-2xl font-extrabold tracking-tight text-slate-200">
              TECH STACK
            </h3>

            <div className="space-y-4">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between text-[0.7rem] uppercase tracking-[2px] text-slate-400">
                    <span>{skill.name}</span>
                    <span className="text-[#00f2ff]">{skill.percent}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="skill-fill h-full rounded-full"
                      style={{
                        width: skillsVisible ? `${skill.percent}%` : '0%',
                        background: skill.gradient,
                        transitionDelay: `${skill.delay}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {TECH_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="border border-[#00f2ff]/20 bg-[#00f2ff]/[0.04] px-3 py-1 text-[0.6rem] uppercase tracking-[2px] text-slate-400 transition-all hover:border-[#00f2ff] hover:text-[#00f2ff] hover:shadow-[0_0_12px_rgba(0,242,255,0.15)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-1 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
              // experience.sort(desc)
            </p>
            <h3 className="mb-6 text-2xl font-extrabold tracking-tight text-slate-200">
              EXPERIENCE
            </h3>

            <div className="relative pl-7 before:absolute before:top-1 before:bottom-1 before:left-2 before:w-px before:bg-[#00f2ff]/20">
              {EXPERIENCE.map((item) => (
                <div key={item.year} className="relative mb-8">
                  <span className="absolute top-1.5 -left-[23px] h-2.5 w-2.5 rounded-full border-2 border-[#00f2ff] bg-[#050508] shadow-[0_0_10px_rgba(0,242,255,0.6)]" />
                  <div className="mb-1 text-[0.62rem] uppercase tracking-[3px] text-[#00f2ff]">
                    {item.year}
                  </div>
                  <div className="text-base font-bold tracking-[0.5px] text-slate-200">
                    {item.title}
                  </div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs tracking-[1px] text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 text-[#ff00e5]" />
                    {item.place}
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="neon-btn"
              >
                <span className="flex items-center gap-2">
                  <Send className="h-3.5 w-3.5" />
                  Get In Touch
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="neon-btn neon-btn--ghost"
              >
                <span className="flex items-center gap-2">
                  <LayoutGrid className="h-3.5 w-3.5" />
                  View Projects
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
