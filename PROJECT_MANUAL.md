# 🌊 Bengaluru Smart Water Quality & Water Loss Monitoring System
### Official Municipal Redressal & Telemetry Platform • BWSSB & BBMP

---

## 📌 1. Project Overview & Problem Statement
Rapid urbanization in Bengaluru has created critical municipal water challenges:
- **Severe Potable Water Loss:** Millions of liters of drinking water escape underground due to aging Cauvery water supply pipeline ruptures before detection.
- **Cross-Contamination Hazards:** Unregulated sewage seepage and back-siphonage into drinking lines cause acute waterborne bacterial outbreaks (*E. coli*, Cholera, Typhoid).
- **Delayed Civic Redressal:** Paper complaints or fragmented toll-free numbers lack automated hydraulic water-loss estimation, GPS incident mapping, and statutory SLA escalation.

**The Solution:**
A unified smart governance platform integrating **Java 17 / Spring Boot 3**, **PostgreSQL 18**, **Leaflet GIS**, **Chart.js telemetry**, **IoT simulated pipeline sensors**, and an **AI Water Quality Index (WQI)** health engine.

---

## 🏛️ 2. System Architecture

```
[Presentation Layer]
   HTML5 / Modern CSS3 / Vanilla ES6+ JavaScript
   ├─ Leaflet.js + OpenStreetMap (GPS Hotspots)
   ├─ Chart.js (Real-Time Visual Telemetry)
   ├─ EXIF.js (Auto Image GPS Extraction)
   └─ Multilingual i18n (English, Kannada, Hindi)
             │
             │ (RESTful JSON APIs over HTTP)
             ▼
[Application Layer]
   Spring Boot 3.4.3 (Java 17)
   ├─ Spring Security (BCrypt Hashing & Role-Based Access)
   ├─ Tomcat NIO Multi-threaded Worker Pool
   ├─ Domain Logic: Hydraulic Loss Flow Engine (L/hr)
   ├─ Concurrency: Synchronized Sequential Docket Generator
   └─ Audit Logger: Statutory Municipal Status Transitions
             │
             │ (HikariCP Relational Connection Pooling)
             ▼
[Data Layer]
   PostgreSQL 18 (`water_monitoring_db`)
   ├─ `users`: Citizens & BWSSB Engineers
   ├─ `complaints`: Geocoded Incidents & Loss Metrics
   └─ `status_updates`: Timestamped Audit Trails
```

---

## 👥 3. User Roles & Credentials

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **👤 Citizen** | `citizen@bwssb.in` | `citizen123` | Lodge complaints, track timeline, view personal grievances, download official docket slips |
| **🛡️ BWSSB Officer** | `admin@bwssb.in` | `admin123` | Executive Command Center, IoT telemetry, SLA escalation, status updates, CSV audit exports |

---

## 🚀 4. How to Run the Project (1 Command)

### Option A: Standard CLI
```bash
cd C:\Users\manga\.gemini\antigravity\scratch\Water_Monitoring_Project
npm start
```
* **Frontend:** `http://localhost:5500`
* **Backend:** `http://localhost:8080/api/admin/dashboard`

### Option B: Batch File
Double-click `start-all.bat` located inside the root project directory.

---

## 🌟 5. Next-Level Innovation Features (Competition Highlights)

1. **🤖 AI Water Quality Index (WQI) & Pathogen Hazard Predictor:**
   - Computes dynamic WQI scores ($0 - 100$) for each issue type.
   - Diagnoses chemical/pathogen profiles (*E. coli*, Turbidity, pH) and renders clinical public health advisories.
2. **📍 EXIF Auto-GPS Incident Extraction:**
   - Automatically parses GPS metadata from uploaded camera photos and locks coordinates onto the Leaflet map without manual pin selection.
3. **⏱️ Government SLA Escalation Engine:**
   - Enforces statutory redressal time limits ($12\text{h}$ for sewage, $18\text{h}$ for major pipeline bursts).
   - Automatically escalates overdue complaints with a pulsing red badge to the BBMP Chief Engineer & Lokayukta desk.
4. **📡 Live IoT Pipeline Acoustic Wave Telemetry:**
   - Live simulated IoT sensor nodes streaming pressure (PSI) and flux (L/min) across major Cauvery feeders (Koramangala, Indiranagar, Bellandur, Whitefield) with automated burst anomaly triggers.
5. **🖨️ 1-Click Official Resolution Docket & PDF Slip:**
   - Generates formal Government of Karnataka / BWSSB formatted print receipts with barcodes and engineer acknowledgment seals.
6. **📥 1-Click Municipal CSV Audit Export:**
   - Instant export of all divisional complaints for city council presentation and resource planning.

---

## 🎤 6. Top 5 Viva / Jury Questions & Winning Answers

#### Q1: "Why PostgreSQL instead of MongoDB/NoSQL?"
> *"Our municipal platform relies on strict transactional integrity (ACID) and relational foreign keys between Citizens, Grievances, and Official Status Audits. PostgreSQL ensures that water loss rates, timeline histories, and sequential dockets never suffer from eventual consistency anomalies."*

#### Q2: "How is Multithreading handled?"
> *"Tomcat's NIO Thread Pool concurrently processes incoming citizen uploads and dashboard updates across independent worker threads. We also implemented a `synchronized` lock on the sequential docket generator in `ComplaintService` to prevent race conditions during peak citizen activity, backed by HikariCP connection pooling."*

#### Q3: "What is the formula for Water Loss estimation?"
> *"We apply an empirical hydraulic orifice model based on pipeline pressure and rupture severity: Minor pinhole drips are modeled at $50\text{ L/hr}$, Moderate cracks at $250\text{ L/hr}$, and Major trunkline ruptures at $800\text{ L/hr}$. The cumulative city-wide loss is dynamically computed until the ticket status is updated to `RESOLVED`."*

#### Q4: "How does the AI WQI Engine work?"
> *"It evaluates the symptom profile reported by the citizen (odor, sewage mixing, color, pipe rupture) against WHO & BIS drinking water standards to estimate pH, turbidity, and pathogen hazards, generating a health risk score and safety advisory."*

#### Q5: "What prevents fake or spam grievances?"
> *"We implemented a multi-layered check: mandatory citizen authentication, EXIF-based photo geolocation verification, and automated ward boundary mapping to ensure that complaints fall strictly within legitimate BBMP municipal divisions."*
