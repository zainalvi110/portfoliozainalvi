export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg border border-cyan-400/30 flex items-center justify-center">
            <span className="font-mono text-xs font-semibold text-cyan-400">ZA</span>
          </div>
          <span className="text-white/25 text-xs font-mono">zainalvi.tech</span>
        </div>

        <p className="text-white/18 text-xs font-mono text-center">
          © {new Date().getFullYear()} Zain Ul Abdeen Alvi · Built for production.
        </p>

        <div className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
          </span>
          <span className="text-white/25 text-xs font-mono">Open to work</span>
        </div>
      </div>
    </footer>
  );
}
