import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { profile, socialLinks } from "../data/social";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 2400);
  };

  return (
    <section id="kontak" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400/90">
            Kontak
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-50 sm:text-4xl light:text-slate-900">
            Mari berkolaborasi
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass flex flex-col justify-between rounded-3xl p-8 lg:col-span-2"
          >
            <div>
              <h3 className="text-lg font-semibold text-slate-50 light:text-slate-900">
                Langsung hubungi
              </h3>
              <p className="mt-2 text-sm text-slate-400 light:text-slate-600">
                Respons tercepat biasanya lewat WhatsApp atau email.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { href: socialLinks.whatsapp, icon: MessageCircle, label: "WhatsApp" },
                { href: socialLinks.instagram, icon: Instagram, label: "Instagram" },
                { href: socialLinks.github, icon: Github, label: "GitHub" },
                { href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200 light:border-slate-200 light:bg-slate-50 light:text-slate-800"
                >
                  <Icon className="h-5 w-5 text-cyan-400" />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            onSubmit={onSubmit}
            className="glass rounded-3xl p-8 lg:col-span-3"
          >
            <div className="mb-6 flex items-center gap-2 text-slate-200 light:text-slate-800">
              <Mail className="h-5 w-5 text-cyan-400" />
              <span className="font-semibold">Kirim pesan</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-slate-400 light:text-slate-600">Nama</span>
                <input
                  required
                  name="name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none ring-cyan-400/40 transition focus:ring-2 light:border-slate-200 light:bg-white light:text-slate-900"
                  placeholder="Nama Anda"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-400 light:text-slate-600">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none ring-cyan-400/40 transition focus:ring-2 light:border-slate-200 light:bg-white light:text-slate-900"
                  placeholder={profile.emailPlaceholder}
                />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="text-slate-400 light:text-slate-600">Pesan</span>
              <textarea
                required
                name="message"
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none ring-cyan-400/40 transition focus:ring-2 light:border-slate-200 light:bg-white light:text-slate-900"
                placeholder="Ceritakan ide atau kebutuhan project Anda..."
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 sm:w-auto sm:px-8"
            >
              <Send className="h-4 w-4" />
              {sent ? "Terkirim (demo)" : "Kirim"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
