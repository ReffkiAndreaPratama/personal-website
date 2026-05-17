import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, MessageCircle, Sparkles } from "lucide-react";
import { profile, socialLinks } from "../data/social";

const quote =
  "Kode yang baik adalah puisi yang bisa dijalankan mesin — dan dipahami manusia.";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-14 light:border-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-slate-300 light:text-slate-700"
        >
          <Sparkles className="h-5 w-5 text-cyan-400" />
          <span className="max-w-xl text-sm italic text-slate-400 light:text-slate-600">
            “{quote}”
          </span>
        </motion.div>

        <div className="flex gap-3">
          {[
            { href: socialLinks.github, icon: Github },
            { href: socialLinks.instagram, icon: Instagram },
            { href: socialLinks.linkedin, icon: Linkedin },
            { href: socialLinks.whatsapp, icon: MessageCircle },
          ].map(({ href, icon: Icon }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -3 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300 light:border-slate-200 light:bg-white light:text-slate-700"
            >
              <Icon className="h-4 w-4" />
            </motion.a>
          ))}
        </div>

        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Dibangun dengan React & Tailwind.
        </p>
      </div>
    </footer>
  );
}
