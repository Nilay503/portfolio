import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onNavigate, onOpenPortal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <nav
      id="mainNav"
      className="fixed top-0 left-0 right-0 z-50 border-b border-[#00f2ff]/10 bg-gradient-to-b from-[#050508]/95 to-[#050508]/75 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => handleClick('home')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
        >
          <span className="text-sm font-bold tracking-[3px] text-[#00f2ff] sm:text-base">
            <span className="text-[#ff00e5]">&gt;</span> Nilay Shukla
          </span>
          <span className="rounded-full border border-[#00f2ff]/25 bg-[#00f2ff]/10 px-2 py-0.5 text-[0.55rem] tracking-[2px] text-[#00f2ff]">
            LIVE
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`rounded-[3px] border px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[2px] transition-all duration-200 ${
                  isActive
                    ? 'border-[#00f2ff]/35 bg-[#00f2ff]/10 text-[#00f2ff] shadow-[0_0_12px_rgba(0,242,255,0.18)]'
                    : 'border-transparent text-slate-400 hover:-translate-y-0.5 hover:border-[#00f2ff]/20 hover:bg-[#00f2ff]/5 hover:text-[#00f2ff]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenPortal}
            title="Open System Portal"
            className="ml-2 inline-flex items-center gap-1.5 rounded-[3px] border border-[#ff00e5]/30 bg-[#ff00e5]/5 px-3 py-1.5 text-[0.65rem] uppercase tracking-[2px] text-[#ff00e5] transition-all hover:border-[#ff00e5] hover:bg-[#ff00e5]/15"
          >
            <Sparkles className="h-3 w-3" />
            Portal
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded border border-[#00f2ff]/20 p-2 text-[#00f2ff] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#00f2ff]/10 bg-[#050508]/95 px-4 py-3 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`w-full rounded border px-3 py-2 text-left text-xs uppercase tracking-[2px] ${
                    isActive
                      ? 'border-[#00f2ff]/35 bg-[#00f2ff]/10 text-[#00f2ff]'
                      : 'border-white/5 text-slate-400 hover:border-[#00f2ff]/20 hover:text-[#00f2ff]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPortal();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-[#ff00e5]/30 bg-[#ff00e5]/10 px-3 py-2 text-xs uppercase tracking-[2px] text-[#ff00e5]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Open Portal
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
