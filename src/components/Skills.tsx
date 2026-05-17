import { motion } from "framer-motion";
import {
  Atom,
  Braces,
  Database,
  Figma,
  FileCode2,
  FileType,
  Github,
  Layers,
  LayoutTemplate,
  Leaf,
  Package,
  Palette,
  Rocket,
  Server,
  Terminal,
  Wind,
} from "lucide-react";
import { skills } from "../data/skills";

const iconMap = {
  layout: LayoutTemplate,
  palette: Palette,
  braces: Braces,
  fileType: FileType,
  atom: Atom,
  rocket: Rocket,
  wind: Wind,
  server: Server,
  package: Package,
  fileCode2: FileCode2,
  layers: Layers,
  database: Database,
  leaf: Leaf,
  terminal: Terminal,
  github: Github,
  figma: Figma,
} as const;

export function Skills() {
  return (
    <section id="skill" className="relative scroll-mt-28 py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400/90">
            Skill
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-50 sm:text-4xl light:text-slate-900">
            Teknologi yang saya kuasai
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, idx) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Braces;
            return (
              <motion.article
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.03 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group glass relative overflow-hidden rounded-2xl p-5"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 opacity-0 transition group-hover:from-cyan-500/10 group-hover:to-blue-600/5 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 transition group-hover:shadow-neon-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-400 light:border-slate-200 light:bg-slate-100 light:text-slate-600">
                    {s.level}%
                  </span>
                </div>
                <h3 className="relative mt-4 font-semibold text-slate-100 light:text-slate-900">
                  {s.name}
                </h3>
                <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-white/10 light:bg-slate-200">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 + idx * 0.02 }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
