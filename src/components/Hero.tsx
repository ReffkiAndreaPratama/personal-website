import { motion } from "framer-motion";
import { ArrowRight, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, socialLinks } from "../data/social";

const roles = [
  "Mahasiswa Informatika",
  "Web Developer",
  "UI Designer",
  "AI Enthusiast",
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const word = roles[roleIndex] ?? "";
    let cancelled = false;
    timers.current = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.current.push(id);
    };

    const erase = (i: number) => {
      if (cancelled) return;
      setDisplay(word.slice(0, i));
      if (i > 0) schedule(() => erase(i - 1), 28);
      else schedule(() => setRoleIndex((r) => (r + 1) % roles.length), 450);
    };

    const type = (i: number) => {
      if (cancelled) return;
      setDisplay(word.slice(0, i));
      if (i < word.length) schedule(() => type(i + 1), 52);
      else schedule(() => erase(word.length - 1), 1100);
    };

    type(0);

    return () => {
      cancelled = true;
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, [roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(59,130,246,0.15),_transparent_50%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl flex-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-cyan-200 light:text-cyan-800"
          >
            Selamat datang
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl light:text-slate-900"
          >
            {profile.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient">{profile.name.split(" ").slice(-1)[0]}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 min-h-[2rem] font-mono text-lg text-cyan-200/90 sm:text-xl light:text-cyan-800"
          >
            {display}
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-cyan-400 align-middle" />
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-3 max-w-xl text-slate-400 light:text-slate-600"
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#project"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-neon transition hover:brightness-110"
            >
              Lihat Project
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-white/5 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:shadow-neon-sm light:border-cyan-600/40 light:bg-white light:text-cyan-900"
            >
              Hubungi Saya
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex gap-3"
          >
            {[
              { href: socialLinks.github, icon: Github, label: "GitHub" },
              { href: socialLinks.instagram, icon: Instagram, label: "Instagram" },
              { href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: socialLinks.whatsapp, icon: MessageCircle, label: "WhatsApp" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-neon-sm light:border-slate-200 light:bg-white light:text-slate-700 light:hover:text-cyan-700"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative mx-auto flex max-w-sm justify-center lg:max-w-none"
        >
          <div className="animate-float relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/40 via-blue-500/20 to-transparent blur-2xl" />
            <div className="relative rounded-full border border-cyan-400/40 bg-gradient-to-br from-white/10 to-transparent p-1.5 shadow-neon light:from-slate-900/10">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-64 w-64 rounded-full object-cover sm:h-72 sm:w-72"
                width={288}
                height={288}
              />
            </div>
            <motion.div
              aria-hidden
              className="absolute -bottom-4 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-cyan-400/20 bg-surface-raised/80 px-4 py-3 text-center text-xs text-cyan-100/90 shadow-xl backdrop-blur-md light:bg-white/90 light:text-cyan-900"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400/90">
                status.online
              </span>
              <p className="mt-1 text-sm font-medium">Terbuka untuk kolaborasi</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
