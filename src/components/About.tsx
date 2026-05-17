import { motion } from "framer-motion";
import { Cpu, GraduationCap, Sparkles } from "lucide-react";
import { profile } from "../data/social";

const timeline = [
  {
    year: "2023 — sekarang",
    title: "Kuliah & Project",
    detail: "Fokus Informatika UNIB, pengembangan web & bot.",
  },
  {
    year: "2022",
    title: "Eksplorasi Stack",
    detail: "React, Laravel, dan dasar AI/ML.",
  },
  {
    year: "2021",
    title: "Awal Perjalanan",
    detail: "Passion di programming dan desain antarmuka.",
  },
];

const stats = [
  { label: "Project selesai", value: "18+" },
  { label: "Skill utama", value: "16" },
  { label: "Tahun ngoding", value: "4+" },
];

const focus = [
  "Web Development",
  "Artificial Intelligence",
  "UI/UX Design",
  "Bot Development",
];

export function About() {
  return (
    <section id="tentang" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400/90">
            Tentang
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-50 sm:text-4xl light:text-slate-900">
            Siapa saya
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass relative overflow-hidden rounded-3xl p-8 lg:col-span-2"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-slate-50 light:text-slate-900">
                  Mahasiswa Informatika — {profile.university}
                </h3>
                <p className="mt-2 text-slate-400 light:text-slate-600">
                  {profile.faculty} • Program Studi {profile.major}
                </p>
                <p className="mt-4 text-slate-300 light:text-slate-700">
                  Saya suka membangun produk digital yang rapi, cepat, dan bermakna —
                  dari antarmuka hingga integrasi AI.
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {focus.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-cyan-100/90 light:text-cyan-900"
                    >
                      <Sparkles className="h-4 w-4 text-cyan-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="glass flex flex-col gap-4 rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 text-slate-200 light:text-slate-800">
              <Cpu className="h-5 w-5 text-cyan-400" />
              <span className="font-semibold">Statistik</span>
            </div>
            <div className="grid gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 light:border-slate-200 light:bg-slate-50"
                >
                  <p className="text-3xl font-bold text-gradient">{s.value}</p>
                  <p className="text-sm text-slate-400 light:text-slate-600">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass mt-8 rounded-3xl p-8"
        >
          <h3 className="text-lg font-semibold text-slate-50 light:text-slate-900">
            Timeline singkat
          </h3>
          <div className="relative mt-8 space-y-8 border-l border-cyan-500/30 pl-8">
            {timeline.map((t) => (
              <div key={t.year} className="relative">
                <span className="absolute -left-[39px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/50 bg-surface-raised light:bg-white">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-neon-sm" />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/90">
                  {t.year}
                </p>
                <p className="mt-1 font-semibold text-slate-100 light:text-slate-900">{t.title}</p>
                <p className="mt-1 text-sm text-slate-400 light:text-slate-600">{t.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
