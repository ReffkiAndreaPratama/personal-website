import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "../data/blog";

export function Blog() {
  return (
    <section id="blog" className="relative scroll-mt-28 py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400/90">
            Blog
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-50 sm:text-4xl light:text-slate-900">
            Tulisan & insight
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className="group glass flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur-md">
                  {post.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <time className="font-mono text-xs text-slate-500 light:text-slate-500">
                  {post.date}
                </time>
                <h3 className="mt-2 text-lg font-semibold text-slate-50 light:text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-400 light:text-slate-600">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200 light:text-cyan-700"
                >
                  Read More
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
