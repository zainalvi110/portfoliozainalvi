import { useEffect, useRef, useState } from 'react';
import { Send, Github, Linkedin, Mail, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// EmailJS credentials
const EMAILJS_PUBLIC_KEY = 'ERxFkI4c2nRRV6la0';
const EMAILJS_SERVICE_ID = 'service_8w2gkpr';
const EMAILJS_TEMPLATE_ID = 'template_7ri8fet';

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
  
  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);
  
  return { ref, visible };
}
 
export default function Contact() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
 
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    
    try {
      // Send email via EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Email send failed:', err);
      setError('Failed to send message. Please try again.');
      setSending(false);
    }
  };
 
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="section-divider mb-20 lg:mb-28" />
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 reveal ${visible ? 'visible' : ''}`}
      >
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-8 bg-cyan-400/50" />
          <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">Contact</span>
        </div>
 
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — large text CTA */}
          <div className="flex flex-col gap-8">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
              <span className="text-white">Let's build</span>
              <br />
              <span className="text-gradient">something</span>
              <br />
              <span className="text-white">great.</span>
            </h2>
 
            <p className="text-white/40 text-lg leading-relaxed max-w-md">
              Open to Data Engineering and AI Engineering roles — in Pakistan or fully remote.
              Reply within 24 hrs.
            </p>
 
            {/* Direct links */}
            <div className="flex flex-col gap-4">
              <a
                href="mailto:zainalvi552@gmail.com"
                className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors"
              >
                <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-cyan-400/30 group-hover:bg-cyan-400/5 transition-all">
                  <Mail size={15} className="group-hover:text-cyan-400 transition-colors" />
                </div>
                <span className="font-mono text-sm">zainalvi552@gmail.com</span>
              </a>
 
              <a
                href="tel:+923182733998"
                className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors"
              >
                <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-cyan-400/30 group-hover:bg-cyan-400/5 transition-all">
                  <span className="text-xs font-mono text-white/40 group-hover:text-cyan-400 transition-colors">#</span>
                </div>
                <span className="font-mono text-sm">+92 318 273 3998</span>
              </a>
            </div>
 
            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Github, href: 'https://github.com/zainalvi110', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/zainulabdeenalvi', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/8 text-white/35 text-sm hover:border-cyan-400/30 hover:text-cyan-400 transition-all"
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
 
            {/* Open-to */}
            <div className="glass bento border border-white/7 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                <span className="text-green-400 text-xs font-mono">Currently open to opportunities</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Data Engineering', 'AI Engineering', 'Analytics', 'Platform'].map((r) => (
                  <span key={r} className="px-2.5 py-1 rounded-full border border-white/8 font-mono text-xs text-white/40">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
 
          {/* Right — form */}
          <div className="glass bento border border-white/7 p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-14 gap-5 text-center">
                <div className="w-14 h-14 rounded-full border border-green-400/30 bg-green-400/5 flex items-center justify-center">
                  <CheckCircle size={24} className="text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Message received</h3>
                  <p className="text-white/35 text-sm mt-2">I'll get back to you within 24 hours.</p>
                </div>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 px-5 py-2 rounded-full border border-white/10 text-white/40 text-sm hover:border-cyan-400/30 hover:text-cyan-400 transition-all"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-5">
                <h3 className="text-lg font-semibold text-white">Send a message</h3>
                
                {error && (
                  <div className="p-3 rounded-lg bg-red-400/10 border border-red-400/30 text-red-400 text-sm">
                    {error}
                  </div>
                )}
 
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs text-white/25 mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-black/30 border border-white/7 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-400/40 focus:bg-cyan-400/3 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-white/25 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full bg-black/30 border border-white/7 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-400/40 focus:bg-cyan-400/3 transition-all"
                    />
                  </div>
                </div>
 
                <div>
                  <label className="block font-mono text-xs text-white/25 mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role, project, or opportunity..."
                    className="w-full bg-black/30 border border-white/7 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-400/40 focus:bg-black/50 transition-all resize-none"
                  />
                </div>
 
                <button
                  type="submit"
                  disabled={sending}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black text-sm font-bold transition-all disabled:opacity-60"
                >
                  {sending ? (
                    <div className="w-4 h-4 border-2 border-black/25 border-t-black rounded-full animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
