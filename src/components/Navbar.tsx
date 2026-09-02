import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

const links = ['Experience', 'Projects', 'Skills', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = links.map((l) => l.toLowerCase());
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(sections[i]);
          return;
        }
      }
      setActive('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 bg-[#020408]/80 backdrop-blur-2xl border-b border-white/5' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center gap-2.5"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 rounded-lg border border-cyan-400/40 flex items-center justify-center">
              <span className="font-mono text-xs font-semibold text-cyan-400">ZA</span>
            </div>
            <span className="hidden sm:block text-white/40 text-xs font-mono tracking-widest uppercase group-hover:text-white/70 transition-colors">
              zainalvi.tech
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  active === link.toLowerCase()
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/80'
                }`}
              >
                {active === link.toLowerCase() && (
                  <span className="absolute inset-0 rounded-full bg-white/6" />
                )}
                {link}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="group flex items-center gap-1.5 px-4 py-2 rounded-full border border-cyan-400/30 text-cyan-400 text-sm font-medium hover:bg-cyan-400/8 hover:border-cyan-400/60 transition-all duration-200"
            >
              Hire me
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block h-px bg-white/60 transition-all duration-300 ${mobileOpen ? 'w-5 rotate-45 translate-y-1.5' : 'w-5'}`} />
            <span className={`block h-px bg-white/60 transition-all duration-300 ${mobileOpen ? 'opacity-0 w-3' : 'w-3'}`} />
            <span className={`block h-px bg-white/60 transition-all duration-300 ${mobileOpen ? 'w-5 -rotate-45 -translate-y-1.5' : 'w-5'}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden flex flex-col justify-end transition-all duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#020408]/95 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <nav className="relative z-10 p-8 flex flex-col gap-3">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className="text-3xl font-semibold text-white/60 hover:text-white py-2 transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-6 py-3 rounded-full border border-cyan-400/40 text-cyan-400 text-center font-medium"
          >
            Hire me
          </a>
        </nav>
      </div>
    </>
  );
}
