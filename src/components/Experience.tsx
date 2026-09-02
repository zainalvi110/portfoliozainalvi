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
    role: 'AI Engineering Training',
    company: 'Samsung AI Innovation Campus × UIT Karachi',
    period: 'Jan 2026 – Apr 2026',
    location: 'Karachi',
    desc: 'Nationally recognized AI training program at Samsung AI Innovation Campus, delivered in collaboration with UIT Karachi. Designed and deployed production-ready AI models across classification, regression, and deep learning tasks.',
    wins: [
      'Deployed 5+ end-to-end AI models using Python, scikit-learn, and TensorFlow — achieving 92%+ accuracy',
      'Applied linear algebra, probability theory, and gradient-based optimization to real-world prediction problems',
      'Delivered fully documented AI projects across design, implementation, evaluation, and results communication',
    ],
    tech: ['Python', 'TensorFlow', 'scikit-learn', 'Neural Networks', 'NumPy', 'pandas'],
    accent: '#22d3ee',
  },
  {
    num: '02',
    role: 'Data Engineering BootCamp',
    company: 'Core Data Engineers (Berlin, Germany)',
    period: 'Aug 2025 – Dec 2025',
    location: 'Remote',
    desc: 'Production-grade bootcamp covering enterprise-level data architecture. Completed sprint-based agile cycles building real-world ETL/ELT systems from scratch, aligned with international engineering standards at Core Data Engineers.',
    wins: [
      'Architected and delivered 8+ end-to-end data projects using SQL, Python, Apache Airflow, and AWS',
      'Covered ETL/ELT architecture, data warehousing, and distributed cloud platforms',
      'Completed rigorous sprint-based cycles replicating production team workflows across the full data stack',
    ],
    tech: ['SQL', 'Python', 'Apache Airflow', 'AWS', 'ETL/ELT', 'Data Warehousing'],
    accent: '#60a5fa',
  },
  {
    num: '03',
    role: 'Data Engineering Training',
    company: 'Saylani Mass IT Training',
    period: 'Nov 2024 – Jun 2025',
    location: 'Karachi',
    desc: 'Intensive data engineering training covering end-to-end pipeline development, cloud platform deployment, and modern data warehouse optimization — with measurable production impact.',
    wins: [
      'Built 3+ ETL pipelines with Python and SQL — eliminating 40+ hours/month of manual data processing',
      'Implemented multi-step workflow orchestration using Apache Airflow and Prefect on AWS and GCP (BigQuery)',
      'Optimized schema design on Snowflake and Databricks — achieving 35% faster analytical queries',
    ],
    tech: ['Python', 'SQL', 'Apache Airflow', 'Prefect', 'AWS', 'GCP', 'BigQuery', 'Snowflake', 'Databricks'],
    accent: '#34d399',
  },
];

const certs = [
  { name: 'Google Data Analytics Professional Certificate', issuer: 'Google' },
  { name: 'Certificate in Artificial Intelligence', issuer: 'Samsung AI Innovation Campus' },
  { name: 'Google Soft Skills Programme Certificate', issuer: 'Google' },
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
