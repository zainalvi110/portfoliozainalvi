import { useEffect, useRef, useState } from 'react';

const LINES = [
  'initializing zain.alvi/portfolio',
  'mounting data lakehouse ........ OK',
  'connecting kafka brokers ....... OK',
  'starting spark streaming ....... OK',
  'loading pipelines [##########] 100%',
  'access granted',
];

export default function BootScreen() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('booted');
    } catch {
      return true;
    }
  });
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setLeaving(true);
    try {
      sessionStorage.setItem('booted', '1');
    } catch {
      /* ignore */
    }
    setTimeout(() => setShow(false), 500);
  };

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = 'hidden';
    const id = setInterval(() => setCount((c) => c + 1), 300);
    const skip = () => finish();
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      clearInterval(id);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  useEffect(() => {
    if (show && count > LINES.length + 1) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[99990] bg-[#020408] flex items-center justify-center px-6 font-mono"
      style={{
        opacity: leaving ? 0 : 1,
        transition: 'opacity 0.5s ease',
        cursor: 'auto',
      }}
    >
      <div className="w-full max-w-lg text-xs sm:text-sm">
        <div className="flex items-center gap-2 mb-5 text-white/30">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 text-[11px]">zain@pipeline:~</span>
        </div>
        <div className="flex flex-col gap-2">
          {LINES.slice(0, count).map((line, i) => (
            <div key={i} className={i === LINES.length - 1 ? 'text-green-400' : 'text-cyan-300/80'}>
              <span className="text-white/25">$ </span>
              {line}
            </div>
          ))}
          {count <= LINES.length && (
            <div className="text-cyan-300/80">
              <span className="text-white/25">$ </span>
              <span className="cursor">_</span>
            </div>
          )}
        </div>
        <div className="mt-8 text-[11px] text-white/20">press any key to skip</div>
      </div>
    </div>
  );
}
