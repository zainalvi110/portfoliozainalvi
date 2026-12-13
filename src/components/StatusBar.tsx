import { useEffect, useState } from 'react';

export default function StatusBar() {
  const [time, setTime] = useState('');
  const [pct, setPct] = useState(0);
  const [section, setSection] = useState('home');

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0);
      let cur = 'home';
      document.querySelectorAll<HTMLElement>('section[id]').forEach((s) => {
        if (window.scrollY >= s.offsetTop - 200) cur = s.id;
      });
      setSection(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearInterval(id);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="status-bar hidden sm:flex" aria-hidden="true">
      <div className="status-progress" style={{ width: `${pct}%` }} />
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-1.5 text-green-400/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
          </span>
          PIPELINE ONLINE
        </span>
        <span className="text-white/30">~/{section}</span>
      </div>
      <div className="flex items-center gap-5 text-white/30">
        <span>SCROLL {String(pct).padStart(3, '0')}%</span>
        <span>KHI {time} PKT</span>
        <span className="text-cyan-400/60">v2.0</span>
      </div>
    </div>
  );
}
