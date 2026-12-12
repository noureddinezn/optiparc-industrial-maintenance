# ⚙️ OptiParc — Industrial Maintenance & CMMS (GMAO) Platform

**OptiParc** is a full-stack Computerized Maintenance Management System (**CMMS / GMAO**) designed to monitor industrial assets in real time, detect IoT threshold deviations, and streamline preventive and corrective maintenance operations across administration and field technician teams.

---

## ✨ Key Features

### 🛡️ Administrator Workspace
- **Real-Time Analytics Dashboard**: Live KPIs, overall equipment availability trends, status distribution charts, and unresolved critical alerts.
- **Equipment & Asset Management**: Register industrial machines, monitor operational status (`Actif`, `En Maintenance`, `En Panne`), inspect historical telemetry, and generate printable **QR Codes**.
- **Team & Role Management**: Manage administrator and field technician accounts with Role-Based Access Control (**RBAC**).
- **Intervention Planning**: Create, filter, prioritize (`Normal` / `Urgent`), and assign maintenance work orders to technicians.
- **IoT Alert Center & Threshold Rules**: Configure per-machine critical thresholds (temperature, pressure, vibration, RPM) and acknowledge active alerts.

### 🔧 Field Technician Workspace
- **Live Operations Dashboard**: Priority tasks, active system health gauges, and quick actions.
- **QR Code Equipment Scanner**: Instantly identify machines on the factory floor and jump straight to telemetry or fault reporting.
- **Telemetry & Diagnostics**: Inspect live sensor gauges and submit new field measurements.
- **Emergency Fault Reporting**: Declare physical breakdowns that automatically generate urgent interventions.
- **Kanban Task Board**: Progress assigned interventions (`À Faire` → `En Cours` → `Terminée`) and close tasks with mandatory maintenance reports (*compte-rendu*).

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v7, Recharts, Axios, `qrcode.react`, `@yudiel/react-qr-scanner` |
| **Backend** | PHP 8.2+, Laravel (Services, Observers, Form Requests, RESTful API) |
| **Authentication** | Laravel Sanctum (Bearer Token Auth) + Role Middlewares |
| **Database** | SQLite / MySQL with Eloquent ORM & Query Caching |

---

## 🚀 Getting Started

### 1. Backend Setup (Laravel API)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### 2. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

---

## 🎥 Demo

A full walkthrough video covering Landing, Registration, Administrator supervision, and Field Technician workflows is available in [`demo_optiparc.mp4`](./demo_optiparc.mp4).
