import { useEffect, useRef, useState } from 'react';
import { ChevronRight, GraduationCap, Award } from 'lucide-react';

function useStagedReveal(count: number, visible: boolean, delay = 80) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(i);
      if (i >= count) clearInterval(id);
    }, delay);
    return () => clearInterval(id);
  }, [visible, count, delay]);
  return shown;
}

const jobs = [
  {
    num: '01',
    role: 'Data Analytics & Automation Engineer (SEAP)',
    company: 'United Bank Limited (UBL)',
    period: 'Oct 2026 – Present',
    location: 'Karachi',
    desc: 'Supporting International Banking Operations (CAD International) across UAE, Qatar, Bahrain, and EPZ — turning manual banking processes into automated data workflows, MIS reporting systems, and interactive dashboards.',
    wins: [
      'Supporting CAD International operations across UAE, Qatar, Bahrain, and EPZ through automated data workflows and analytical reporting',
      'Developing and automating MIS reports and interactive Power BI dashboards that give regional banking teams clear operational visibility',
      'Using Oracle, SQL, and Python to extract, transform, and validate banking datasets — cutting manual reporting effort and improving data accuracy',
    ],
    tech: ['Oracle', 'SQL', 'Python', 'Power BI', 'MIS Reporting', 'Process Automation'],
    accent: '#22d3ee',
  },
  {
    num: '02',
    role: 'Frontend AI Engineering Intern',
    company: 'FlyRank AI (Sarajevo, Bosnia)',
    period: 'Jun 2026 – Sep 2026',
    location: 'Remote',
    desc: 'Internship contributing to AI-driven applications — from data preprocessing and model evaluation to deployment strategy and technical documentation.',
    wins: [
      'Contributed to the development and integration of AI-driven applications using Python and machine learning frameworks to optimize operational workflows',
      'Collaborated on data preprocessing, model evaluation, and deployment strategies to improve the accuracy and efficiency of internal AI tools',
      'Documented technical workflows and model architectures for seamless handover and scalability across future engineering cycles',
    ],
    tech: ['Python', 'Machine Learning', 'Model Evaluation', 'Data Preprocessing', 'AI Applications'],
    accent: '#60a5fa',
  },
  {
    num: '03',
    role: 'Flutter Fellow',
    company: 'Bytewise Limited',
    period: 'Jun 2024 – Aug 2024',
    location: 'Karachi',
    desc: 'Two-month technical fellowship focused on cross-platform mobile application development with Flutter and Dart.',
    wins: [
      'Engineered responsive mobile interfaces and integrated RESTful APIs for dynamic data fetching and state management',
      'Built cross-platform applications using Flutter and Dart as part of a rigorous 2-month fellowship',
      'Applied software engineering best practices — Git/GitHub version control, debugging, and technical documentation',
    ],
    tech: ['Flutter', 'Dart', 'REST APIs', 'Git / GitHub'],
    accent: '#34d399',
  },
];

const certs = [
  { name: 'Google Data Analytics Professional Certificate', issuer: 'Google' },
  { name: 'Certificate in Artificial Intelligence', issuer: 'Samsung AI Innovation Campus' },
  { name: 'Google Soft Skills Program Certificate', issuer: 'Google' },
  { name: 'Core Data Engineering Virtual Course', issuer: 'CDE' },
  { name: 'Data Analytics Virtual Experience Program', issuer: 'Deloitte' },
];

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function Experience() {
  const { ref, visible } = useReveal();
  const [open, setOpen] = useState<number | null>(0);
  const shown = useStagedReveal(jobs.length + 2, visible, 120);

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="section-divider mb-20 lg:mb-28" />
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${visible ? 'visible' : ''}`}
      >
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-8 bg-cyan-400/50" />
          <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">Experience & Training</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">
          {/* Left: role list */}
          <div className="lg:w-72 shrink-0 flex flex-col gap-1 lg:pr-8">
            {jobs.map((job, i) => (
              <button
                key={i}
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  opacity: shown > i ? 1 : 0,
                  transform: shown > i ? 'translateX(0)' : 'translateX(-16px)',
                  transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                }}
                className={`group text-left px-4 py-4 rounded-xl transition-colors duration-200 ${
                  open === i ? 'bg-white/5 border border-white/8' : 'hover:bg-white/3'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className={`font-mono text-xs mb-1 ${open === i ? 'text-cyan-400' : 'text-white/25'}`}>
                      {job.num}
                    </div>
                    <div className={`text-sm font-semibold leading-snug ${open === i ? 'text-white' : 'text-white/45'}`}>
                      {job.role}
                    </div>
                    <div className={`text-xs mt-0.5 font-mono ${open === i ? 'text-white/50' : 'text-white/25'}`}>
                      {job.company}
                    </div>
                  </div>
                  <ChevronRight
                    size={14}
                    className={`shrink-0 mt-1 transition-transform ${open === i ? 'text-cyan-400 rotate-90' : 'text-white/20'}`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Right: detail panel */}
          <div className="flex-1 lg:border-l lg:border-white/7 lg:pl-12">
            {jobs.map((job, i) =>
              open === i ? (
                <div key={i} className="flex flex-col gap-7 animate-[fadeInUp_0.4s_ease]">
                  <div>
                    <div className="font-mono text-xs mb-2" style={{ color: job.accent + 'aa' }}>
                      {job.period} · {job.location}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">{job.role}</h3>
                    <div className="text-xl font-semibold mt-1" style={{ color: job.accent + '80' }}>
                      @ {job.company}
                    </div>
                  </div>

                  <p className="text-white/45 leading-relaxed text-base max-w-2xl">{job.desc}</p>

                  <div>
                    <div className="font-mono text-xs text-white/25 uppercase tracking-widest mb-3">
                      Key Highlights
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {job.wins.map((w, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-white/55 text-sm"
                          style={{
                            animation: `fadeInUp 0.4s ease both`,
                            animationDelay: `${j * 80 + 100}ms`,
                          }}
                        >
                          <span className="shrink-0 mt-1 w-1 h-1 rounded-full" style={{ background: job.accent }} />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-full font-mono text-xs border border-white/8 text-white/40 hover:border-cyan-400/25 hover:text-cyan-400/70 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
            {open === null && (
              <p className="text-white/20 text-sm font-mono">← Select a role to view details</p>
            )}
          </div>
        </div>

        {/* Education + Certs row */}
        <div className="grid md:grid-cols-2 gap-4 mt-16">
          {/* Education */}
          <div className="glass bento border border-white/7 p-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap size={14} className="text-cyan-400" />
              <span className="font-mono text-xs text-cyan-400/70 uppercase tracking-widest">Education</span>
            </div>
            <div className="text-lg font-bold text-white">B.Sc. Computer Science</div>
            <div className="text-white/50 text-sm mt-0.5">Sindh Madresatul Islam University</div>
            <div className="font-mono text-xs text-white/25 mt-1">Feb 2023 – Dec 2026</div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Data Engineering', 'Cloud Computing', 'Database Systems', 'Algorithms', 'Operating Systems'].map((c) => (
                <span key={c} className="px-2 py-0.5 rounded-full border border-white/7 font-mono text-[10px] text-white/30">{c}</span>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="glass bento border border-white/7 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award size={14} className="text-blue-400" />
              <span className="font-mono text-xs text-blue-400/70 uppercase tracking-widest">Certifications</span>
            </div>
            <ul className="flex flex-col gap-3">
              {certs.map((c) => (
                <li key={c.name} className="flex items-start gap-3">
                  <span className="shrink-0 mt-1.5 w-1 h-1 rounded-full bg-blue-400/60" />
                  <div>
                    <div className="text-sm text-white/70">{c.name}</div>
                    <div className="font-mono text-xs text-white/25 mt-0.5">{c.issuer}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
