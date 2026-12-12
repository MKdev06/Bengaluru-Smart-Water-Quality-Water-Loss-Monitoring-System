# Free Live Deployment Guide (No Credit Card, No College USN)

Use this smooth **3-step free stack**:
1. **Database:** [Neon.tech](https://neon.tech) (Free PostgreSQL)
2. **Backend:** [Render.com](https://render.com) (Free Docker Web Service)
3. **Frontend:** [Vercel](https://vercel.com) or [Netlify](https://app.netlify.com) (Free Static Hosting)

---

## Step 1: Database (Neon.tech)
1. Sign up on **https://neon.tech** with GitHub.
2. Click **Create Project** → Name: `water-monitoring-db` → Region: `Singapore` (closest to Bengaluru).
3. Copy your **Connection Details**:
   - **Host:** e.g. `ep-xxx.ap-southeast-1.aws.neon.tech`
   - **Database:** `neondb`
   - **Username:** e.g. `neondb_owner`
   - **Password:** `<your-neon-password>`
4. Your Spring Boot JDBC URL will be:
   ```text
   jdbc:postgresql://<HOST>:5432/<DATABASE>?sslmode=require
   ```

---

## Step 2: Backend (Render.com)
1. Sign up on **https://render.com** with GitHub.
2. Click **New + → Web Service** → Connect repo `Bengaluru-Smart-Water-Quality-Water-Loss-Monitoring-System`.
3. Fill settings:
   - **Root Directory:** `backend`
   - **Environment / Runtime:** `Docker`
   - **Instance Type:** `Free`
4. Add **Environment Variables**:
   - `DB_URL` = `jdbc:postgresql://<HOST>:5432/<DATABASE>?sslmode=require`
   - `DB_USERNAME` = `<your-neon-username>`
   - `DB_PASSWORD` = `<your-neon-password>`
5. Click **Create Web Service**. After ~3 minutes, copy your live backend URL:
   ```text
   https://<your-service>.onrender.com
   ```

> **Note:** On the first load after 15 minutes of inactivity, Render's free backend takes ~30–50 seconds to wake up. Once awake, it runs smoothly.

---

## Step 3: Connect Frontend & Deploy (Vercel / Netlify)
1. Open `frontend/js/app.js` and update `PROD_BACKEND_URL` (top of file) with your live Render URL:
   ```js
   const PROD_BACKEND_URL = 'https://<your-service>.onrender.com';
   ```
   Commit & push to GitHub.
2. Sign up on **https://vercel.com** (or **https://app.netlify.com**) with GitHub.
3. Import your repo and set:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Other` (no build command needed)
4. Click **Deploy** — you'll get a permanent HTTPS link that works smoothly on **PC, Android, and iPhone**!

---

## Demo Login Credentials
- **Citizen:** `citizen@bwssb.in` / `citizen123`
- **Admin (BWSSB Officer):** `admin@bwssb.in` / `admin123`
