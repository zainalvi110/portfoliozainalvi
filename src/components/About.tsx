import { useEffect, useRef, useState } from 'react';
import { MapPin, Zap, Award, Coffee } from 'lucide-react';
 
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}
 
function Counter({ to, suffix = '', start }: { to: number; suffix?: string; start: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const dur = 1600;
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(e * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, to]);
  return <span>{val}{suffix}</span>;
}
 
export default function About() {
  const { ref, visible } = useReveal();
 
  return (
    <section className="py-20 lg:py-28">
      <div className="section-divider mb-20 lg:mb-28" />
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${visible ? 'visible' : ''}`}
      >
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-8 bg-cyan-400/50" />
          <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">About</span>
        </div>
 
        {/* Bento grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 grid-rows-auto gap-4">
          {/* Bio — wide */}
          <div className="col-span-2 lg:col-span-2 row-span-2 glass bento p-8 border border-white/7 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug mb-4">
                I build the systems that make your data{' '}
                <span className="text-gradient">actually useful.</span>
              </h2>
              <p className="text-white/45 leading-relaxed">
                From raw event streams to ML-ready feature stores — I design, build, and maintain 
                data infrastructure that teams depend on every day. My focus: reliability, scale, 
                and pipelines that don't page you at 3am.
              </p>
            </div>
 
            <div className="flex flex-wrap gap-2">
              {['Data Engineering', 'AI Engineering', 'Analytics Eng'].map((role) => (
                <span
                  key={role}
                  className="px-3 py-1.5 rounded-full border border-cyan-400/20 text-cyan-400/70 text-xs font-mono"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
 
          {/* Years */}
          <div className="glass bento p-6 border border-white/7 flex flex-col justify-between">
            <Award size={18} className="text-cyan-400/60" />
            <div>
              <div className="text-5xl font-bold text-white">
                <Counter to={3} suffix="+" start={visible} />
              </div>
              <div className="text-white/35 text-sm font-mono mt-1">years of experience</div>
            </div>
          </div>
 
          {/* Pipelines shipped */}
          <div className="glass bento p-6 border border-white/7 flex flex-col justify-between">
            <Zap size={18} className="text-blue-400/60" />
            <div>
              <div className="text-5xl font-bold text-white">
                <Counter to={12} suffix="+" start={visible} />
              </div>
              <div className="text-white/35 text-sm font-mono mt-1">pipelines shipped</div>
            </div>
          </div>
 
          {/* Location */}
          <div className="glass bento p-6 border border-white/7 flex flex-col justify-between">
            <MapPin size={18} className="text-red-400/60" />
            <div>
              <div className="text-xl font-bold text-white">Karachi</div>
              <div className="text-white/35 text-sm font-mono mt-1">Pakistan · UTC+5</div>
              <div className="mt-3 text-xs text-white/25 font-mono">Remote · Europe OK</div>
            </div>
          </div>
 
          {/* Fun fact */}
          <div className="glass bento p-6 border border-white/7 flex flex-col justify-between">
            <Coffee size={18} className="text-amber-400/60" />
            <div>
              <div className="text-xl font-bold text-white">
                <Counter to={3} start={visible} /> companies
              </div>
              <div className="text-white/35 text-sm font-mono mt-1">where data ran faster</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 