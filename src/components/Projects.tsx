import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

const projects = [
  {
    id: 'p1',
    title: 'Banking Sector Metadata-Driven Pipeline',
    subtitle: 'Azure Databricks · Medallion Architecture',
    desc: 'Architected a dynamic, metadata-driven pipeline on Azure Databricks using Bronze/Silver/Gold medallion layers to unify 5+ disparate banking data sources — processing 500,000+ daily records. A custom SQL Server control framework automates watermarked incremental loads, eliminating 100% of hardcoded ingestion scripts and cutting maintenance by 40%.',
    stats: [
      { val: '500k+', label: 'records/day' },
      { val: '5+', label: 'data sources' },
      { val: '40%', label: 'less maintenance' },
    ],
    tech: ['Azure Databricks', 'PySpark', 'Azure SQL', 'Azure Blob Storage', 'Delta Lake', 'Unity Catalog'],
    size: 'featured',
    gradient: 'from-cyan-950/80 via-[#020408] to-[#020408]',
    border: 'border-cyan-500/15',
    accent: '#22d3ee',
  },
  {
    id: 'p1b',
    title: 'Real-Time Fraud Detection Lakehouse',
    subtitle: 'Databricks · Kafka · Lakeflow',
    desc: 'Architected an end-to-end real-time fraud detection system on Databricks, ingesting 10,000+ streaming events per second via Apache Kafka and joining static PostgreSQL records through Lakeflow Connect. Stream-stream and stream-static joins run in Lakeflow Spark Declarative Pipelines across a Bronze/Silver/Gold medallion on Delta Lake, with Lakeflow Jobs and Unity Catalog powering real-time fraud alerts and live BI dashboards.',
    stats: [
      { val: '10k+', label: 'events/sec' },
      { val: 'Real-time', label: 'fraud alerts' },
      { val: '3-layer', label: 'medallion' },
    ],
    tech: ['Databricks', 'Apache Kafka', 'Spark Streaming', 'PostgreSQL', 'Delta Lake', 'Unity Catalog', 'Lakeflow'],
    size: 'featured',
    gradient: 'from-rose-950/60 via-[#020408] to-[#020408]',
    border: 'border-rose-500/15',
    accent: '#fb7185',
  },
  {
    id: 'p2',
    title: 'Telematics Data Lake Pipeline',
    subtitle: 'Real-Time Streaming · AWS Kinesis',
    desc: 'Engineered a multi-layer medallion pipeline for customer complaint data at scale. Delta Live Tables on Databricks with AWS Kinesis as streaming source reduced data availability latency from 8+ hours to under 2 minutes — and cut report generation time from 6 hours to 15 minutes.',
    stats: [
      { val: '< 2min', label: 'latency' },
      { val: '6h → 15m', label: 'report time' },
    ],
    tech: ['AWS Kinesis', 'Databricks', 'Delta Live Tables', 'Delta Lake'],
    size: 'medium',
    gradient: 'from-blue-950/60 via-[#020408] to-[#020408]',
    border: 'border-blue-500/12',
    accent: '#60a5fa',
  },
  {
    id: 'p3',
    title: 'Real-Time Streaming Pipeline',
    subtitle: 'Kafka · Spark · Sentiment AI',
    desc: 'End-to-end streaming system capable of ingesting, transforming, and serving 100k+ events/second. Integrated MongoDB Atlas for storage, Elasticsearch + Kibana for dashboards with <500ms query latency, and a Sentiment Analysis model adding enriched sentiment columns to the stream.',
    stats: [
      { val: '100k+', label: 'events/sec' },
      { val: '<500ms', label: 'query latency' },
    ],
    tech: ['Apache Kafka', 'Spark Structured Streaming', 'MongoDB Atlas', 'Elasticsearch', 'Kibana'],
    size: 'medium',
    gradient: 'from-emerald-950/60 via-[#020408] to-[#020408]',
    border: 'border-emerald-500/12',
    accent: '#34d399',
  },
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

export default function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="section-divider mb-20 lg:mb-28" />
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${visible ? 'visible' : ''}`}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between mb-12 slide-left"
          style={{ animationPlayState: visible ? 'running' : 'paused' }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400/50" />
            <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">Projects</span>
          </div>
          <a
            href="https://github.com/zainalvi110"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 text-white/30 hover:text-white/70 text-sm transition-colors"
          >
            <Github size={14} />
            GitHub
            <ArrowUpRight size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Featured — full width */}
          {projects
            .filter((p) => p.size === 'featured')
            .map((p) => (
              <div
                key={p.id}
                className={`project-card scan-line group relative col-span-1 md:col-span-2 glass bento border ${p.border} p-8 flex flex-col justify-between min-h-[320px] bg-gradient-to-br ${p.gradient} overflow-hidden fade-up`}
                style={{
                  animationDelay: '100ms',
                  animationPlayState: visible ? 'running' : 'paused',
                }}
              >
                {/* Animated corner ring */}
                <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 border border-cyan-400/10 rounded-full rotate-ring" />
                <div className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 border border-cyan-400/8 rounded-full rotate-ring" style={{ animationDirection: 'reverse', animationDuration: '5s' }} />

                <div
                  className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-15"
                  style={{ background: p.accent }}
                />

                <div className="relative z-10 flex flex-col gap-5 h-full">
                  <div>
                    <div
                      className="font-mono text-xs mb-2 fade-up"
                      style={{ color: p.accent + '80', animationDelay: '180ms', animationPlayState: visible ? 'running' : 'paused' }}
                    >
                      {p.subtitle}
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-bold text-white fade-up"
                      style={{ animationDelay: '240ms', animationPlayState: visible ? 'running' : 'paused' }}
                    >
                      {p.title}
                    </h3>
                    <p
                      className="text-white/40 mt-3 leading-relaxed max-w-2xl fade-up"
                      style={{ animationDelay: '320ms', animationPlayState: visible ? 'running' : 'paused' }}
                    >
                      {p.desc}
                    </p>
                  </div>

                  <div className="flex gap-8">
                    {p.stats.map((s, si) => (
                      <div
                        key={s.label}
                        className="badge-pop"
                        style={{
                          animationDelay: `${si * 100 + 400}ms`,
                          animationPlayState: visible ? 'running' : 'paused',
                        }}
                      >
                        <div className="text-xl font-bold text-white glow-pop" style={{ animationDelay: `${si * 100 + 500}ms` }}>{s.val}</div>
                        <div className="text-xs font-mono text-white/30">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto stagger">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full border border-white/8 font-mono text-xs text-white/35 hover:border-cyan-400/30 hover:text-cyan-400/60 transition-colors fade-up"
                        style={{ animationDelay: '600ms', animationPlayState: visible ? 'running' : 'paused' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

          {/* Medium cards — side by side */}
          {projects
            .filter((p) => p.size === 'medium')
            .map((p, pi) => (
              <div
                key={p.id}
                className={`project-card scan-line group relative glass bento border ${p.border} p-6 flex flex-col justify-between min-h-[280px] bg-gradient-to-br ${p.gradient} overflow-hidden fade-up`}
                style={{
                  animationDelay: `${pi * 120 + 300}ms`,
                  animationPlayState: visible ? 'running' : 'paused',
                }}
              >
                <div
                  className="pointer-events-none absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl opacity-15"
                  style={{ background: p.accent }}
                />
                <div
                  className="pointer-events-none absolute -bottom-8 -left-8 w-24 h-24 border rounded-full opacity-10"
                  style={{ borderColor: p.accent, animation: 'rotateRing 10s linear infinite' }}
                />
                <div className="relative z-10 flex flex-col gap-4 h-full">
                  <div>
                    <div className="font-mono text-xs mb-1.5" style={{ color: p.accent + '80' }}>{p.subtitle}</div>
                    <h3 className="text-xl font-bold text-white">{p.title}</h3>
                    <p className="text-white/38 text-sm mt-2 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="flex gap-6 mt-auto">
                    {p.stats.map((s, si) => (
                      <div
                        key={s.label}
                        className="badge-pop"
                        style={{
                          animationDelay: `${si * 80 + pi * 120 + 500}ms`,
                          animationPlayState: visible ? 'running' : 'paused',
                        }}
                      >
                        <div className="text-lg font-bold text-white glow-pop" style={{ animationDelay: `${si * 80 + pi * 120 + 600}ms` }}>{s.val}</div>
                        <div className="text-xs font-mono text-white/28">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full border border-white/7 font-mono text-xs text-white/30 hover:border-white/20 hover:text-white/55 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
