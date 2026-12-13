import { useEffect, useState } from 'react';
import { ArrowDown, MapPin, Sparkles, Database, Zap, FileText } from 'lucide-react';

const roles = [
  'Data Engineer',
  'Pipeline Architect',
  'AI Engineer',
  'Analytics & Automation Engineer',
];

function PipelineSVG() {
  return (
    <svg
      viewBox="0 0 520 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden
    >
      <defs>
        <filter id="glow-c" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-b" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-o" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="node-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#164e63" />
          <stop offset="100%" stopColor="#020408" />
        </radialGradient>
        <radialGradient id="node-blue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#020408" />
        </radialGradient>
        <radialGradient id="node-orange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#431407" />
          <stop offset="100%" stopColor="#020408" />
        </radialGradient>
      </defs>
      <path d="M 82 148 C 126 148, 126 70, 158 70" stroke="#22d3ee" strokeWidth="1.5" className="flow-path" style={{ animationDelay: '0s' }} />
      <path d="M 82 158 C 126 158, 126 240, 158 240" stroke="#22d3ee" strokeWidth="1.5" className="flow-path" style={{ animationDelay: '0.4s' }} />
      <path d="M 208 70 C 256 70, 256 153, 284 153" stroke="#60a5fa" strokeWidth="1.5" className="flow-path-slow" style={{ animationDelay: '1s' }} />
      <path d="M 208 240 C 256 240, 256 163, 284 163" stroke="#60a5fa" strokeWidth="1.5" className="flow-path-slow" style={{ animationDelay: '1.4s' }} />
      <path d="M 340 148 C 386 148, 386 70, 412 70" stroke="#22d3ee" strokeWidth="1.5" className="flow-path" style={{ animationDelay: '2s' }} />
      <path d="M 340 158 C 386 158, 386 240, 412 240" stroke="#f97316" strokeWidth="1.5" className="flow-path-slow" style={{ animationDelay: '2.4s' }} />
      <g filter="url(#glow-c)" className="node-glow">
        <circle cx="50" cy="153" r="30" fill="url(#node-cyan)" stroke="#22d3ee" strokeWidth="1.2" />
      </g>
      <text x="50" y="149" textAnchor="middle" fill="#22d3ee" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">RAW</text>
      <text x="50" y="161" textAnchor="middle" fill="#22d3ee" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">DATA</text>
      <text x="50" y="195" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Source</text>
      <g filter="url(#glow-b)" style={{ animationDelay: '0.3s' }} className="node-glow">
        <circle cx="183" cy="70" r="26" fill="url(#node-blue)" stroke="#60a5fa" strokeWidth="1.2" />
      </g>
      <text x="183" y="67" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">KAF</text>
      <text x="183" y="78" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">KA</text>
      <text x="183" y="108" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Stream</text>
      <g filter="url(#glow-b)" style={{ animationDelay: '0.8s' }} className="node-glow">
        <circle cx="183" cy="240" r="26" fill="url(#node-blue)" stroke="#60a5fa" strokeWidth="1.2" />
      </g>
      <text x="183" y="237" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">SPAR</text>
      <text x="183" y="248" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">K</text>
      <text x="183" y="278" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Batch</text>
      <g filter="url(#glow-c)" style={{ animationDelay: '1.5s' }} className="node-glow">
        <circle cx="312" cy="155" r="30" fill="url(#node-cyan)" stroke="#22d3ee" strokeWidth="1.4" />
      </g>
      <text x="312" y="159" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">dbt</text>
      <text x="312" y="197" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Transform</text>
      <g filter="url(#glow-c)" style={{ animationDelay: '2.2s' }} className="node-glow">
        <circle cx="440" cy="70" r="26" fill="url(#node-cyan)" stroke="#22d3ee" strokeWidth="1.2" />
      </g>
      <text x="440" y="67" textAnchor="middle" fill="#22d3ee" fontSize="8" fontFamily="JetBrains Mono" fontWeight="500">SNOW</text>
      <text x="440" y="78" textAnchor="middle" fill="#22d3ee" fontSize="8" fontFamily="JetBrains Mono" fontWeight="500">FLAKE</text>
      <text x="440" y="108" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Warehouse</text>
      <g filter="url(#glow-o)" style={{ animationDelay: '2.8s' }} className="node-glow">
        <circle cx="440" cy="240" r="26" fill="url(#node-orange)" stroke="#f97316" strokeWidth="1.2" />
      </g>
      <text x="440" y="237" textAnchor="middle" fill="#fb923c" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">API</text>
      <text x="440" y="248" textAnchor="middle" fill="#fb923c" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="500">/ BI</text>
      <text x="440" y="278" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">Serve</text>
      {[60, 120, 180, 240, 300, 360, 420, 480].map((x) =>
        [30, 90, 150, 210, 270].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="rgba(255,255,255,0.04)" />
        ))
      )}
    </svg>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const role = roles[roleIdx];
    let t: ReturnType<typeof setTimeout>;
    if (isTyping) {
      if (typed.length < role.length) {
        t = setTimeout(() => setTyped(role.slice(0, typed.length + 1)), 55);
      } else {
        t = setTimeout(() => setIsTyping(false), 2200);
      }
    } else {
      if (typed.length > 0) {
        t = setTimeout(() => setTyped(typed.slice(0, -1)), 30);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setIsTyping(true);
      }
    }
    return () => clearTimeout(t);
  }, [typed, isTyping, roleIdx]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 10;
    const y = ((e.clientY - top) / height - 0.5) * -10;
    setTilt({ x, y });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-20 left-0 w-[500px] h-[500px] bg-cyan-500/6 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/6 rounded-full blur-[120px]" />

      {/* Ghost headline */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <span className="text-stroke text-[16vw] font-bold leading-none tracking-tighter whitespace-nowrap opacity-80">
          DATA ENGINEER
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center">

          {/* Left — text */}
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-2">
              <Sparkles size={12} className="text-cyan-400" />
              <span className="font-mono text-xs text-cyan-400/80 tracking-widest uppercase">
                Based in Karachi · Open to Remote
              </span>
            </div>

            <div>
              <h1 className="font-bold leading-[0.95] tracking-tight">
                <span className="block text-6xl md:text-7xl lg:text-8xl text-white">Zain Ul</span>
                <span className="block glitch text-6xl md:text-7xl lg:text-8xl text-gradient" data-text="Abdeen Alvi">Abdeen Alvi</span>
              </h1>
            </div>

            <div className="flex items-center gap-2 font-mono text-base text-white/50">
              <span className="text-cyan-400">&gt;</span>
              <span className="text-white/80 min-w-[14ch]">{typed}</span>
              <span className="cursor text-cyan-400 font-bold">_</span>
            </div>

            <p className="text-white/45 text-lg leading-relaxed max-w-lg">
              Data Analytics & Automation Engineer at UBL, turning manual banking processes into automated
              pipelines, MIS reports, and Power BI dashboards — with Kafka, Databricks, and Spark behind it.
            </p>

            <div className="flex items-center gap-2 text-sm text-white/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span>Available for new opportunities</span>
              <span className="text-white/15 mx-1">·</span>
              <MapPin size={11} className="text-white/30" />
              <span>Karachi, Pakistan</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:zainalvi552@gmail.com"
                className="magnetic px-7 py-3.5 rounded-full bg-cyan-400 text-black text-sm font-bold hover:bg-cyan-300 transition-colors"
              >
                Hire Me
              </a>
              <a
                href="/Zain_Ul_Abdeen_Alvi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic flex items-center gap-2 px-7 py-3.5 rounded-full glass border border-cyan-400/25 text-cyan-400 text-sm font-semibold hover:border-cyan-400/60 hover:bg-cyan-400/5 transition-all"
              >
                <FileText size={14} />
                Resume
              </a>
              <a
                href="#contact"
                className="magnetic px-7 py-3.5 rounded-full glass border border-white/10 text-white/50 text-sm font-medium hover:border-white/20 hover:text-white/80 transition-all"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Right — Photo */}
          <div
            className="hidden lg:flex items-center justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div
              className="relative"
              style={{
                transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                transition: 'transform 0.15s ease',
              }}
            >
              {/* Glow behind photo */}
              <div className="absolute inset-0 rounded-3xl bg-cyan-400/10 blur-2xl scale-110 pointer-events-none" />

              {/* Photo frame */}
              <div
                className="relative w-[320px] h-[400px] rounded-3xl overflow-hidden border border-cyan-400/20"
                style={{ boxShadow: '0 0 60px rgba(34,211,238,0.12), 0 0 120px rgba(34,211,238,0.05)' }}
              >
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-3xl z-10" />
                <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-cyan-400/50 rounded-tr-3xl z-10" />
                <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-cyan-400/50 rounded-bl-3xl z-10" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-cyan-400/50 rounded-br-3xl z-10" />

                <img
                  src="/Zain_Ul_Abdeen_Alvi.png"
                  alt="Zain Ul Abdeen Alvi"
                  className="w-full h-full object-cover object-top"
                />

                <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#020408]/80 to-transparent" />

                {/* Name badge */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <div className="glass rounded-xl px-3 py-2 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-white text-xs font-semibold">Zain Ul Abdeen Alvi</div>
                      <div className="text-cyan-400/70 text-[10px] font-mono">Data Engineer</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
                      </span>
                      <span className="text-green-400 text-[10px] font-mono">Open</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat chip — bottom-right corner, clear of photo */}
              <div className="absolute -bottom-14 right-0 float badge-pop glass bento px-4 py-3 border border-cyan-400/20 hover:border-cyan-400/40 transition-colors" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-2">
                  <Database size={12} className="text-cyan-400" />
                  <div>
                    <div className="text-lg font-bold text-white leading-none glow-pop">100k<span className="text-cyan-400">+</span></div>
                    <div className="text-[10px] text-white/40 font-mono">events/sec</div>
                  </div>
                </div>
              </div>

              {/* Stat chip — top-left corner, clear of photo */}
              <div className="absolute -top-14 left-0 float-2 badge-pop glass bento px-4 py-3 border border-blue-400/20 hover:border-blue-400/40 transition-colors" style={{ animationDelay: '1.1s' }}>
                <div className="flex items-center gap-2">
                  <Zap size={12} className="text-blue-400" />
                  <div>
                    <div className="text-lg font-bold text-white leading-none glow-pop">12<span className="text-blue-400">+</span></div>
                    <div className="text-[10px] text-white/40 font-mono">pipelines shipped</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20">
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
