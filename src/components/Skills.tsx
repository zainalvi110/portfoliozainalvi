import { useEffect, useRef, useState } from 'react';

const categories = [
  {
    name: 'Pipelines',
    color: '#22d3ee',
    items: [
      { name: 'Apache Kafka', level: 5 },
      { name: 'Apache Airflow', level: 5 },
      { name: 'Apache Spark', level: 5 },
      { name: 'Spark Streaming', level: 5 },
      { name: 'Prefect', level: 4 },
      { name: 'Delta Live Tables', level: 5 },
    ],
  },
  {
    name: 'Languages',
    color: '#60a5fa',
    items: [
      { name: 'Python', level: 5 },
      { name: 'SQL', level: 5 },
      { name: 'PySpark', level: 5 },
      { name: 'NoSQL', level: 4 },
      { name: 'Git / GitHub', level: 5 },
    ],
  },
  {
    name: 'Cloud & Infra',
    color: '#a78bfa',
    items: [
      { name: 'Azure Databricks', level: 5 },
      { name: 'AWS Kinesis / S3', level: 5 },
      { name: 'GCP BigQuery', level: 4 },
      { name: 'Docker', level: 5 },
      { name: 'Delta Lake', level: 5 },
      { name: 'Unity Catalog', level: 4 },
    ],
  },
  {
    name: 'Data Stores',
    color: '#34d399',
    items: [
      { name: 'Snowflake', level: 5 },
      { name: 'Databricks Lakehouse', level: 5 },
      { name: 'MongoDB Atlas', level: 4 },
      { name: 'Elasticsearch', level: 4 },
      { name: 'SQL Server', level: 5 },
      { name: 'MySQL', level: 5 },
      { name: 'Oracle', level: 5 },
    ],
  },
  {
    name: 'Analytics & Automation',
    color: '#fbbf24',
    items: [
      { name: 'Power BI', level: 5 },
      { name: 'MIS Reporting', level: 5 },
      { name: 'KPI Dashboards', level: 5 },
      { name: 'Kibana', level: 4 },
      { name: 'Process Automation', level: 5 },
      { name: 'Workflow Optimization', level: 5 },
    ],
  },
];

const marqueeItems = [
  'Apache Spark', 'Kafka', 'Airflow', 'Prefect', 'Snowflake', 'BigQuery',
  'Python', 'PySpark', 'AWS', 'GCP', 'Azure', 'Delta Lake',
  'Databricks', 'MongoDB Atlas', 'Elasticsearch', 'SQL Server', 'Docker', 'Kibana',
  'Delta Live Tables', 'Unity Catalog', 'scikit-learn', 'TensorFlow', 'Kinesis', 'Power BI', 'Oracle', 'Lakeflow',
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

function AnimatedBar({ level, color, visible, delay }: { level: number; color: string; visible: boolean; delay: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setW((level / 5) * 100), delay);
    return () => clearTimeout(t);
  }, [visible, level, delay]);

  return (
    <div className="flex-1 h-1 rounded-full bg-white/6 overflow-hidden">
      <div
        className="h-full rounded-full"
        style={{
          width: `${w}%`,
          background: `linear-gradient(to right, ${color}60, ${color})`,
          boxShadow: w > 0 ? `0 0 8px ${color}50` : 'none',
          transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      />
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="section-divider mb-20 lg:mb-28" />
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Label */}
          <div
            className="flex items-center gap-3 mb-12 slide-left"
            style={{ animationPlayState: visible ? 'running' : 'paused' }}
          >
            <span className="h-px w-8 bg-cyan-400/50" />
            <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">Skills</span>
          </div>

          {/* Category grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16 stagger">
            {categories.map((cat, ci) => (
              <div
                key={cat.name}
                className="glass bento border border-white/7 p-6 flex flex-col gap-5 fade-up"
                style={{
                  animationDelay: `${ci * 100}ms`,
                  animationPlayState: visible ? 'running' : 'paused',
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full pulse-border"
                    style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                  />
                  <span className="font-mono text-xs uppercase tracking-widest" style={{ color: cat.color + '90' }}>
                    {cat.name}
                  </span>
                </div>

                <div className="flex flex-col gap-3.5">
                  {cat.items.map((item, ii) => (
                    <div key={item.name} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">{item.name}</span>
                        <span className="font-mono text-[10px] text-white/25">{item.level * 20}%</span>
                      </div>
                      <AnimatedBar
                        level={item.level}
                        color={cat.color}
                        visible={visible}
                        delay={ci * 120 + ii * 60 + 200}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee strip */}
        <div className="relative overflow-hidden border-y border-white/5 py-5 bg-white/1">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#020408] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#020408] to-transparent z-10" />
          <div className="shimmer absolute inset-0 z-0 pointer-events-none" />
          <div className="flex gap-5 marquee-track whitespace-nowrap relative z-10">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/7 font-mono text-xs text-white/35 shrink-0 hover:border-cyan-400/30 hover:text-cyan-400/60 transition-colors cursor-default"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-400/60" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: 'Batch & Streaming',
                desc: 'Designing robust pipelines that handle both high-volume batch jobs and sub-second streaming — Kafka, Spark, and Kinesis at production scale.',
                color: '#22d3ee',
              },
              {
                title: 'AI & ML Engineering',
                desc: 'Trained at Samsung AI Innovation Campus — deploying classification and deep learning models with scikit-learn and TensorFlow at 92%+ accuracy.',
                color: '#60a5fa',
              },
              {
                title: 'Data Reliability',
                desc: 'Medallion architecture, watermarked incremental loads, and observability built in — so pipelines stay trusted and self-healing at scale.',
                color: '#34d399',
              },
            ].map((area, i) => (
              <div
                key={area.title}
                className="glass glass-hover bento border border-white/7 p-6 fade-up"
                style={{
                  animationDelay: `${i * 100 + 400}ms`,
                  animationPlayState: visible ? 'running' : 'paused',
                }}
              >
                <div className="w-8 h-0.5 mb-4 rounded-full" style={{ background: area.color }} />
                <h4 className="font-semibold text-white mb-2">{area.title}</h4>
                <p className="text-white/38 text-sm leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
