# Bengaluru Smart Water Quality & Water Loss Monitoring System

> **Clean Water, Healthy Bengaluru (ಬೆಂಗಳೂರು ಜಲ ಮಂಡಳಿ - BWSSB & BBMP)**  
> **Pin-to-Pin Build Workflow for BE Computer Science & Engineering (BE CSE) Project**

A complete full-stack civic water grievance, quality monitoring, and pipeline leakage telemetry system designed specifically for **Bengaluru City**.

---

## 🏛️ Project Architecture & City Scope

- **Target City:** Bengaluru (Bangalore), Karnataka
- **Municipal Authorities:** BWSSB (Bangalore Water Supply and Sewerage Board) & BBMP (Bruhat Bengaluru Mahanagara Palike)
- **Map Focus Area:** Centered at `[12.9716° N, 77.5946° E]` covering East, West, South, Mahadevapura, and Bommanahalli zones.
- **Wards Covered:**
  - `Ward 112 - Indiranagar`
  - `Ward 150 - Bellandur`
  - `Ward 151 - Koramangala`
  - `Ward 174 - HSR Layout`
  - `Ward 84 - Whitefield`
  - `Ward 148 - Marathahalli`
  - `Ward 45 - Malleshwaram`
  - `Ward 176 - BTM Layout`
  - `Ward 153 - Jayanagar`
  - `Ward 7 - Yelahanka`
  - `Ward 192 - Electronic City / Begur`
  - `Ward 19 - Hebbal`

---

## 🎯 Image ke 12 Steps Ka Implementation Breakdown

| Step | Component | Status | Details |
|---|---|:---:|---|
| **Step 1** | **Start Computer** | ✅ Done | Project folder `Water_Monitoring_Project` configured. |
| **Step 2** | **Install Tools** | ✅ Done | Java 17, Maven 3.9, Python 3, PostgreSQL 18 & pgAdmin 4 verified. |
| **Step 3** | **Create Project** | ✅ Done | Clean separation of `backend/` and `frontend/`. |
| **Step 4** | **Build Backend** | ✅ Done | Spring Boot REST API (`/api/auth`, `/api/complaints`, `/api/admin`). |
| **Step 5** | **Build Database** | ✅ Done | PostgreSQL 18 (`water_monitoring_db`) with `users`, `complaints`, `status_updates` tables via pgAdmin 4. |
| **Step 6** | **Build Frontend** | ✅ Done | Citizen Portal (`index.html`, `report.html`, `my.html`), Admin Portal (`admin.html`), Auth (`login.html`). |
| **Step 7** | **Add Core Features** | ✅ Done | **6 Issue Types**: Dirty/Colour Change, Bad Smell, Suspected Contamination, Pipeline Leakage, Sewage Mixing, Other. <br>**4 Status States**: Submitted → Under Verification → Action in Progress → Resolved. |
| **Step 8** | **Map & Water-Loss View** | ✅ Done | Leaflet OpenStreetMap over Bengaluru, ward-wise grievance counts, hourly pipeline water loss calculation (Liters/Hour). |
| **Step 9** | **Optional AI Image Check** | ⏳ Phase 2 | Basic version live; computer vision turbidity analysis can be plugged into `/uploads/` pipeline. |
| **Step 10** | **Test the Project** | ✅ Done | End-to-end automated API testing, database schema check constraint validation, and frontend HTTP checks passed. |
| **Step 11** | **Run Locally** | ✅ Live | Backend live on `http://localhost:8080`, Frontend live on `http://localhost:5500`. |
| **Step 12** | **Final Demo & Submission** | ✅ Ready | Complete with PPT/Viva documentation, realistic seed data, and 1-click startup batch scripts. |

---

## 🔑 Demo Login Credentials

| Role | Email | Password | Assigned Division |
|---|---|---|---|
| **Bengaluru Citizen** | `citizen@bwssb.in` | `citizen123` | Praveen Rao (Ward 151 - Koramangala) |
| **BWSSB Executive Engineer** | `admin@bwssb.in` | `admin123` | Executive Engineer Kulkarni (Bengaluru Central Division) |

> `login.html` page par **1-Click Demo Buttons** available hain jo automatically credentials fill kar dete hain.

---

## 🚀 How to Run (Localhost)

1. **Frontend Web App:** Open 👉 **`http://localhost:5500`** in any browser.
2. **Backend REST API:** Running on 👉 **`http://localhost:8080/api/admin/dashboard`**.
3. **Database (pgAdmin 4):** Connect to `water_monitoring_db` on port `5432` with username `postgres`.
