# 🚀 Personal Website — Reffki Andrea Pratama

Website portfolio pribadi modern dan futuristik dibangun dengan React, Tailwind CSS, dan Framer Motion.

![Preview](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80)

## ✨ Fitur

- 🌙 Dark mode & Light mode toggle
- 🎯 Animated cursor custom
- ⚡ Loading screen animasi
- 📊 Scroll progress bar
- 🎆 Particle background
- ✍️ Typing effect di Hero
- 🔝 Back to top button
- 📱 Responsive mobile-first
- 🎨 Glassmorphism UI
- 🌊 Smooth animations (Framer Motion)

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS** — styling utility-first
- **Framer Motion** — animasi
- **Lucide React** — icon
- **Vite** — build tool

## 📁 Struktur Folder

```
src/
├── components/     # Semua komponen UI
├── context/        # ThemeContext (dark/light mode)
├── data/           # Data statis (projects, skills, blog, social)
├── pages/          # Halaman (Home)
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Cara Install & Jalankan

### Prasyarat
- Node.js versi 18 atau lebih baru
- npm atau yarn

### Install

```bash
# Clone repository
git clone https://github.com/USERNAME/portfolio.git

# Masuk ke folder project
cd portfolio

# Install dependencies
npm install
```

### Jalankan di lokal

```bash
npm run dev
```

Buka browser di `http://localhost:5173`

### Build untuk production

```bash
npm run build
```

Output ada di folder `dist/`.

## ⚙️ Konfigurasi

Sebelum deploy, update data pribadi di file berikut:

**`src/data/social.ts`** — ganti link sosial dan info profil:
```ts
export const socialLinks = {
  whatsapp: "https://wa.me/628XXXXXXXXXX",   // nomor WA kamu
  instagram: "https://instagram.com/username",
  github: "https://github.com/username",
  linkedin: "https://linkedin.com/in/username",
};

export const profile = {
  name: "Nama Kamu",
  avatar: "URL_FOTO_KAMU",
  // ...
};
```

**`src/data/projects.ts`** — update link live demo dan repo project kamu.

---

## 🌐 Cara Deploy Gratis

### Option 1: Vercel (Rekomendasi — Paling Mudah)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) → Login dengan GitHub
3. Klik **"Add New Project"** → Import repository ini
4. Biarkan semua setting default (Vercel auto-detect Vite)
5. Klik **Deploy** → selesai!

URL otomatis: `https://nama-repo.vercel.app`

> Setiap push ke branch `main` akan auto-deploy ulang.

---

### Option 2: Netlify

1. Push project ke GitHub
2. Buka [netlify.com](https://netlify.com) → Login dengan GitHub
3. Klik **"Add new site"** → **"Import an existing project"**
4. Pilih repository ini
5. Isi build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Klik **Deploy site**

URL otomatis: `https://random-name.netlify.app`

---

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Tambahkan script di `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Update `vite.config.ts` — ganti `base`:
   ```ts
   base: "/nama-repository/",
   ```

4. Jalankan:
   ```bash
   npm run deploy
   ```

URL: `https://username.github.io/nama-repository`

---

## 📝 Lisensi

MIT License — bebas digunakan dan dimodifikasi.

---

<p align="center">Made with ❤️ by Reffki Andrea Pratama</p>
