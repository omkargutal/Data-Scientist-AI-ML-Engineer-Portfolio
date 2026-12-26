# Omkar Gutal | Data Scientist & AI/ML Engineer Portfolio

A portfolio website built with **Next.js**, **Tailwind CSS**, and **PostgreSQL**.

## 🚀 Live Features
- **Dynamic Content**: All projects, certificates, and work experiences are served live from PostgreSQL.
- **Admin Studio**: A built-in, passcode-protected dashboard (`/admin`) for adding new data without touching code.
- **Hand-drawn UI**: Rough.js outlines and sketches, with a p5.brush illustration.

## 🛠 Tech Stack
- **Frontend**: Next.js 16, React 19, Tailwind CSS, Rough.js, p5.brush
- **Backend**: Next.js API Routes (Serverless)
- **Database**: PostgreSQL (Neon on Vercel) via `pg`
- **Icons**: Lucide React

## 📦 Getting Started

### Prerequisites
- Node.js 20.9+
- PostgreSQL (local, or Neon through the Vercel Marketplace)

### Local Development
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Set the environment variable** in `.env.local` (see `.env.example`)
   ```env
   DATABASE_URL=postgresql://user@localhost:5432/portfolio
   ADMIN_PASSCODE=choose-a-long-random-passcode
   ```
3. **Create the tables and initial content**
   ```bash
   createdb portfolio
   psql -d portfolio -f db/schema.sql -f db/seed.sql
   ```
4. **Run the development server**
   ```bash
   npm run dev
   ```

---

## 🔄 GitHub auto-sync
Add the topic `portfolio` to a public repository (on GitHub: the gear next to **About**) and it appears under Projects within about an hour.

| Portfolio field | Comes from |
|---|---|
| Title | Repository name |
| Description | Repository description |
| Tags | Other topics, or the main language |
| Category | Topic `nlp`, `genai`, `llm`, `rag`, `deep-learning`, `machine-learning`, `mlops` or `data-science` |
| Live demo | Repository website |

A project added by hand with the same repository URL takes priority. Private repositories are never synced.

---

## ▲ Deploy on Vercel
1. Import the repository into Vercel.
2. In the project's **Storage** tab, add a **Neon** Postgres database. This sets `DATABASE_URL`. Under **Settings → Environment Variables**, add `ADMIN_PASSCODE`.
3. In the Neon SQL editor, run `db/schema.sql`, then `db/seed.sql`.
4. Redeploy.

---

## 🔐 Data Studio (Admin)
To update your portfolio live:
1. Navigate to `/admin`.
2. Enter your passcode (the value of `ADMIN_PASSCODE`).
3. Fill out the forms to instantly push new Projects, Journey items, or Education entries to your live site.

## 📄 License
This project is for personal use. All rights reserved &copy; 2026 Omkar Gutal.
