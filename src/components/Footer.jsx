import { ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative z-10 border-t border-[#00f2ff]/10 bg-[#050508]/70 backdrop-blur-md py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6">
        <div className="tracking-[2px] text-slate-500">
          <span className="font-bold text-[#00f2ff]">
            <span className="text-[#ff00e5]">&gt;</span> Nilay Shukla
          </span>{' '}
          <span className="mx-2 text-slate-700">|</span>
          <span>Built with React &amp; Matter.js</span>
        </div>

        <div className="flex items-center gap-4 text-[0.65rem] uppercase tracking-[2px] text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="transition-colors hover:text-[#00f2ff]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="transition-colors hover:text-[#00f2ff]"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="transition-colors hover:text-[#00f2ff]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1 rounded border border-[#00f2ff]/25 px-2.5 py-1 text-[#00f2ff] transition-all hover:border-[#00f2ff] hover:bg-[#00f2ff]/10"
          >
            Top
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
