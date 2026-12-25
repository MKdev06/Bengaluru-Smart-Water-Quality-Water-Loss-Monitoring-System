# 🌊 Bengaluru Smart Water Quality & Water Loss Monitoring System

> **Clean Water, Healthy Bengaluru (ಬೆಂಗಳೂರು ಜಲ ಮಂಡಳಿ — BWSSB & BBMP)**

A complete full-stack **civic water grievance, water quality assessment, and pipeline leakage telemetry platform** built for **Bengaluru City**, featuring a Spring Boot 3 REST backend, PostgreSQL 18 database, mobile-responsive web portal (PWA), and a native Android APK application.

---

## ✨ Key Features

- **Citizen Grievance Portal:** Lodge water quality & pipeline leakage complaints across **22 Bengaluru BBMP wards** with interactive **Leaflet.js** pin-drop mapping, GPS location, and incident photo uploads.
- **Auto-GPS EXIF Extraction:** Automatically extracts latitude & longitude metadata from uploaded incident photos via `EXIF.js`.
- **AI Water Quality Index (WQI) & Health Advisory:** Computes dynamic `0–100` WQI scores, turbidity/pH estimates, pathogen risk profiles, and clinical advisories.
- **AI Proximity Cluster Detector:** Automatically detects active complaints of the same type in the same ward to prevent duplicates and speed up crew dispatch.
- **Executive Municipal Command Hub (`admin.html`):**
  - Live **Chart.js** analytics & Bengaluru **Leaflet** hotspot map
  - Simulated **IoT Smart Grid** pipeline pressure (PSI) & flow (L/m) telemetry
  - Dynamic **SLA Countdown & Escalation** tracking
  - **Revenue Loss (₹/hr)** & **Pumping Carbon Footprint (kWh/hr)** counters
  - **1-Click Official Redressal Slip** (Print/PDF) & **Municipal CSV Audit Export**
- **Multilingual Support:** Instant switching between **English**, **ಕನ್ನಡ (Kannada)**, and **हिंदी (Hindi)**.
- **Mobile Ready (Android APK + iOS/Android PWA):**
  - Installable native Android app (`android-app/` + `frontend/downloads/BWSSB-Water-Monitor.apk`) with Vector Adaptive Icon, GPS, and Camera upload support.
  - Responsive mobile UI with `☰` navigation drawer and **PWA** (`manifest.json` + `sw.js`) support for Android & iPhone.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Java 17, Spring Boot 3.4.3, Spring Security (BCrypt), Spring Data JPA / Hibernate, Maven |
| **Database** | PostgreSQL 18 (`water_monitoring_db`), HikariCP Connection Pooling |
| **Frontend (Web & PWA)** | HTML5, CSS3, Vanilla ES6+ JavaScript, Leaflet.js, Chart.js, EXIF.js |
| **Android App** | Java, XML, Android SDK (API 35), Gradle 8.13 (`android-app/`) |
| **Deployment** | Docker (`backend/Dockerfile`), Neon PostgreSQL, Render, Vercel / Netlify |

---

## 🏛️ Covered Bengaluru BBMP Wards (22 Wards)

`Ward 112 - Indiranagar` • `Ward 150 - Bellandur` • `Ward 151 - Koramangala` • `Ward 174 - HSR Layout` • `Ward 84 - Whitefield` • `Ward 148 - Marathahalli` • `Ward 45 - Malleshwaram` • `Ward 176 - BTM Layout` • `Ward 153 - Jayanagar` • `Ward 7 - Yelahanka` • `Ward 192 - Electronic City / Begur` • `Ward 19 - Hebbal` • `Ward 178 - JP Nagar` • `Ward 162 - Banashankari` • `Ward 196 - Anjanapura / Kanakapura Rd` • `Ward 154 - Basavanagudi` • `Ward 99 - Rajajinagar` • `Ward 123 - Vijayanagar` • `Ward 159 - Kengeri` • `Ward 52 - KR Puram` • `Ward 149 - Varthur / Sarjapur Rd` • `Ward 110 - Sampangi Rama Nagar / MG Rd`

---

## 🔑 Login Credentials

| Role | Email | Password | Access Scope |
|---|---|---|---|
| **👤 Bengaluru Citizen** | `citizen@bwssb.in` | `citizen123` | Report issues, view personal grievances, track timeline, download official slip |
| **🛡️ BWSSB Officer (Admin)** | `admin@bwssb.in` | `admin123` | Executive Command Dashboard, IoT telemetry, status updates, CSV audit export |

---

## 🚀 Quick Start (Local)

```bash
npm install
npm start
```

- **Frontend (PC):** `http://localhost:5500`
- **Frontend (Mobile LAN):** `http://<YOUR_PC_IP>:5500`
- **Backend REST API:** `http://localhost:8080/api/admin/dashboard`
- **PostgreSQL Database:** `water_monitoring_db` on port `5432`

### ☁️ Free Cloud Deployment
See [DEPLOY_FREE.md](./DEPLOY_FREE.md) for step-by-step instructions to deploy for free on **Neon.tech** (PostgreSQL) + **Render.com** (Docker Backend) + **Vercel / Netlify** (Frontend).
