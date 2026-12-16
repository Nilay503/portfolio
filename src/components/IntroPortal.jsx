import { useEffect, useState } from 'react';
import { ArrowRight, Gamepad2, LayoutGrid, Mail, User, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function IntroPortal({ isOpen, onClose, onNavigate }) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setClosing(false);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = (targetSection) => {
    setClosing(true);
    setTimeout(() => {
      onClose();
      if (targetSection) {
        onNavigate(targetSection);
      }
    }, 360);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className={`fixed inset-0 z-[300] flex items-center justify-center overflow-x-hidden overflow-y-auto px-4 py-6 transition-all duration-300 ${
        closing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(0, 242, 255, 0.08) 0%, rgba(5, 5, 8, 0.96) 65%)',
      }}
    >
      <div className="portal-wrap my-auto">
        <div className="neon-box scanlines relative w-[min(92vw,390px)] px-6 py-8 text-center sm:px-9 sm:py-10">
          <button
            type="button"
            onClick={() => handleClose()}
            aria-label="Close portal"
            className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded border border-transparent text-[#00f2ff]/80 transition-all hover:rotate-90 hover:border-[#ff00e5]/40 hover:text-[#ff00e5]"
          >
            <X className="h-4 w-4" />
          </button>

          <p className="mb-1.5 text-[0.58rem] uppercase tracking-[4px] text-slate-500">
            SYSTEM INITIALIZED
          </p>
          <span className="block text-3xl font-extrabold uppercase tracking-[6px] text-[#00f2ff] drop-shadow-[0_0_20px_rgba(0,242,255,0.45)]">
            Welcome
          </span>
          <p className="mt-1.5 mb-6 text-[0.62rem] uppercase tracking-[3px] text-slate-500">
            WHERE DO YOU WANT TO GO?
          </p>

          <div className="relative z-10 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleClose('projects')}
              className="portal-btn flex w-full items-center justify-between border border-[#00f2ff]/25 bg-transparent px-4 py-3 text-xs uppercase tracking-[3px] text-slate-200 transition-all hover:translate-x-1 hover:border-[#00f2ff] hover:text-[#00f2ff] hover:shadow-[0_0_20px_rgba(0,242,255,0.14)]"
            >
              <span className="flex items-center gap-2.5">
                <LayoutGrid className="h-4 w-4 opacity-60" />
                Projects
              </span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </button>

            <a
              href={PROFILE.gameUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portal-btn flex w-full items-center justify-between border border-[#00f2ff]/25 bg-transparent px-4 py-3 text-xs uppercase tracking-[3px] text-slate-200 transition-all hover:translate-x-1 hover:border-[#ff00e5] hover:text-[#ff00e5] hover:shadow-[0_0_20px_rgba(255,0,229,0.14)]"
            >
              <span className="flex items-center gap-2.5">
                <Gamepad2 className="h-4 w-4 opacity-60" />
                Play Game
              </span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </a>

            <button
              type="button"
              onClick={() => handleClose('about')}
              className="portal-btn flex w-full items-center justify-between border border-[#00f2ff]/25 bg-transparent px-4 py-3 text-xs uppercase tracking-[3px] text-slate-200 transition-all hover:translate-x-1 hover:border-[#39ff14] hover:text-[#39ff14] hover:shadow-[0_0_20px_rgba(57,255,20,0.14)]"
            >
              <span className="flex items-center gap-2.5">
                <User className="h-4 w-4 opacity-60" />
                About Me
              </span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </button>

            <button
              type="button"
              onClick={() => handleClose('contact')}
              className="portal-btn flex w-full items-center justify-between border border-[#00f2ff]/25 bg-transparent px-4 py-3 text-xs uppercase tracking-[3px] text-slate-200 transition-all hover:translate-x-1 hover:border-[#a855f7] hover:text-[#a855f7] hover:shadow-[0_0_20px_rgba(168,85,247,0.14)]"
            >
              <span className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 opacity-60" />
                Contact
              </span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleClose()}
            className="mt-5 text-[0.6rem] tracking-[2px] text-slate-500 transition-colors hover:text-[#00f2ff]"
          >
            <span className="mr-1 text-[#39ff14]/70">//</span>
            Enter Interactive Sandbox &amp; Scroll
          </button>
        </div>
      </div>
    </div>
  );
}
