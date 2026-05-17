export type BlogPost = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  tag: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Membangun UI React yang Skalabel",
    date: "2026-04-12",
    excerpt: "Pola komponen, state lokal vs global, dan tips menjaga codebase tetap rapi.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    tag: "React",
  },
  {
    id: "2",
    title: "AI dalam Workflow Developer",
    date: "2026-03-28",
    excerpt: "Dari code completion hingga review — batasan etis dan produktivitas nyata.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tag: "AI",
  },
  {
    id: "3",
    title: "Web Performance Praktis",
    date: "2026-02-15",
    excerpt: "Lazy loading, bundle split, dan metrik Core Web Vitals yang perlu dipantau.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tag: "Web Development",
  },
  {
    id: "4",
    title: "JavaScript Modern yang Wajib Dikuasai",
    date: "2026-01-30",
    excerpt: "Async/await, modules, dan fitur ES202+ untuk kode yang lebih aman.",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c8479?w=800&q=80",
    tag: "JavaScript",
  },
  {
    id: "5",
    title: "Prinsip UI Design untuk Developer",
    date: "2025-12-08",
    excerpt: "Spacing, hierarki visual, dan konsistensi desain tanpa jadi desainer penuh waktu.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    tag: "UI Design",
  },
];
