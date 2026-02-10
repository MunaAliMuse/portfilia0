# Muna Ali Muuse – Full Stack Developer Portfolio

**Repository:** [https://github.com/MunaAliMuse/portfilia](https://github.com/MunaAliMuse/portfilia)

Portfolio with **backend** (Node.js) and **frontend** (HTML/CSS/JS in `backend/public`).

## Structure

- **backend/** – API (profile, skills, projects, contact) + serves portfolio page
- **backend/public/index.html** – Portfolio (Home, About, Skills, Projects, Contact)
- **frontend/** – React + Tailwind (Dark Blue + Green), components: Header, Hero, Projects, Contact

## Run locally

**Option A – Backend only (static portfolio):**
```bash
cd backend
node server.js
```
Open **http://localhost:3000**.

**Option B – React + Tailwind frontend:**
```bash
# Terminal 1 – Backend
cd backend && node server.js

# Terminal 2 – Frontend
cd frontend && npm install && npm run dev
```
Open **http://localhost:5173**. Frontend proxies `/api` to backend (port 3000).

**CV Download:** Add your PDF to `frontend/public/cv.pdf` so “Download CV” works.

## Online u saar (Deploy)

Portfolio-ga si aad ugu saarto internet, raac **DEPLOY.md** – talaabooyin Render.com, Vercel iyo GitHub Pages.

**Quick (Render):** Push to GitHub → https://render.com → New Web Service → connect repo → **Root Directory:** `backend` → **Start Command:** `node server.js` → Deploy. Link-kaaga waa portfolio-gaaga online.

---

## GitHub-ka saar (Put on GitHub)

1. **GitHub-ka:** fur https://github.com/new  
   - Repository name: `portfolio` (ama `portfio`)  
   - Public  
   - **Create repository** (ha ku darin README – project-kaaga waa jira)

2. **Terminal-ka (PowerShell):**

```bash
cd c:\Users\hp\Desktop\portfio
git init
git add .
git commit -m "Portfolio - Muna Ali Muuse Full Stack MERN"
git branch -M main
git remote add origin https://github.com/MunaAliMuse/portfilia.git
git push -u origin main
```

Repo: **https://github.com/MunaAliMuse/portfilia**

3. Haddii aad hore ugu soo jiiday repo: `git remote add origin ...` waa qaadi doontaa. Haddii "origin" jiro, isticmaal:  
   `git remote set-url origin https://github.com/MunaAliMuse/portfilia.git`  
   kadib: `git push -u origin main`

## GitHub link portfolio-ka

Profile-ka: **https://github.com/MunaAliMuse** – waa gudaha `backend/server.js` (profile.github). Portfolio-ka Hero, Contact iyo project cards waxay ka soo qaadaan link-kaas.

## Customize

- **backend/server.js** – `profile` (name, email, whatsapp, github, linkedin), `skills`, `projects` (github, demo links per project).

## API

| Method | Endpoint       | Description        |
|--------|----------------|--------------------|
| GET    | /api/profile   | Profile info       |
| GET    | /api/skills    | Skills by category |
| POST   | /api/contact   | Contact form       |

Projects + linkiyada waa frontend/HTML kaliya (backend ka saar).
