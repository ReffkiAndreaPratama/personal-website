import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useRef } from "react";
import { projects } from "../data/projects";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(mx, { stiffness: 260, damping: 22 });
  const ry = useSpring(my, { stiffness: 260, damping: 22 });

  const rotateX = useMotionTemplate`perspective(900px) rotateX(${ry}deg) rotateY(${rx}deg)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px * 18);
    my.set(-py * 18);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.05 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform: rotateX }}
      className="group relative"
    >
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-cyan-400/50 via-blue-500/20 to-transparent opacity-60 blur-[1px] transition group-hover:opacity-100" />
      <div className="glass relative flex h-full flex-col overflow-hidden rounded-3xl">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-semibold text-slate-50 light:text-slate-900">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm text-slate-400 light:text-slate-600">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-100 light:text-cyan-900"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 sm:flex-none"
            >
              Live Demo
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-200 sm:flex-none light:border-slate-200 light:bg-white light:text-slate-800"
            >
              GitHub
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="project" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400/90">
            Project
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-50 sm:text-4xl light:text-slate-900">
            Showcase project
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
