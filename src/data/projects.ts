export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
};

export const projects: Project[] = [
  {
    id: "1",
    title: "Bot WhatsApp AI",
    description: "Asisten otomatis berbasis AI untuk balasan cepat dan integrasi layanan.",
    tech: ["Node.js", "WhatsApp API", "OpenAI"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
  {
    id: "2",
    title: "Sistem Kasir",
    description: "Aplikasi kasir modern dengan laporan penjualan dan manajemen stok.",
    tech: ["React", "Laravel", "MySQL"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
  {
    id: "3",
    title: "Website Portfolio",
    description: "Portfolio interaktif dengan animasi halus dan dark mode.",
    tech: ["React", "Tailwind", "Framer Motion"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
  {
    id: "4",
    title: "Dashboard Admin",
    description: "Panel analitik real-time dengan grafik dan manajemen pengguna.",
    tech: ["Next.js", "TypeScript", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
  {
    id: "5",
    title: "AI Chat App",
    description: "Obrolan dengan model bahasa alami dan UI glassmorphism.",
    tech: ["React", "Python", "FastAPI"],
    image:
      "https://images.unsplash.com/photo-1531746797557-4c285c32c24e?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
  {
    id: "6",
    title: "Landing Page Startup",
    description: "Halaman arahan cepat, SEO-friendly, dan konversi tinggi.",
    tech: ["Next.js", "Tailwind", "Vercel"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
];
