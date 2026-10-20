# 🎓 Smart AI Campus
> **"One Smart Campus. Every Student Supported."**

An AI-Powered Intelligent University Management and Student Assistance Platform that connects students, faculty, administrators, facilities, transportation, laboratories, libraries, and academic resources in one unified ecosystem.

---

## 🎨 Visual Identity & Brand Design
Built with an academic Wine Red & Light Sand color palette:
- **Primary Wine Red**: `#722F37`
- **Deep Wine Red**: `#4A1F27`
- **Light Sand**: `#F3E8D2`
- **Warm Cream**: `#FBF7F0`
- **Success**: `#2F7D5B`
- **Warning**: `#C18A32`
- **Danger**: `#B83232`

---

## 🚀 Key Features & Modules

### 1. 🏛️ Photorealistic Moving Campus Background
- Cinematic slow camera panning across modern engineering university architecture.
- Atmospheric daylight, glass facades, student walkways, and landscaped courtyards.
- Wine Red translucent overlay preserving high-contrast text legibility.
- Accessible motion toggle (pause/play) adhering to reduced-motion preferences.

### 2. 🤖 CampusMate AI (Dual Text & Voice Assistant)
- **Floating Assistant & Full-Screen Interface**: Available on every page via quick launcher.
- **Web Speech API**: Hands-free speech-to-text recognition and browser-native speech synthesis (`speechSynthesis`).
- **RAG-Grounded Intelligence**: Contextual answers citing official university bylaws, examination schedules, and student regulations.
- **Direct Authorized Actions**: One-click facility reservation, bus tracking, study quiz generation, and ticket creation.

### 3. 👥 4 Distinct Role Dashboards
- **Student Portal**: Timetable, subject attendance with 75% target calculator, assignment tracker, library catalog, transit GPS, and AI study mentor.
- **Faculty Portal**: Class schedules, live one-tap attendance logging, AI-assisted 90-minute lesson planner, and academic support indicators.
- **Administrator Console**: University KPIs, live emergency broadcast banner, facility load tables, and resolution analytics.
- **Campus Operations**: Maintenance work orders, priority triage, technician dispatch, and resolution note updates.

### 4. 🧭 Interactive Campus Navigation Map
- 2D Plan & Isometric 3D visualization toggle.
- Hotspot building inspection for Turing Tech Block, Central Library, Innovation Center, and Aryabhatta Hostel.
- Accessible turn-by-turn route calculation and walking distance estimation.

### 5. ⚡ Campus Digital Twin & IoT Environment Monitor
- Real-time telemetry monitoring grid power load (428.6 kW), water consumption (18,450 L), indoor AQI (38), and solar generation (142.3 kW).
- Clearly labeled: *Demonstration Mode (72% Live LoRaWAN Sensors, 28% Simulated Anomaly Feeds)*.
- Predictive machine learning insights for preventive maintenance.

---

## 🛠️ Tech Stack
- **Frontend**: React 19 + TypeScript / JavaScript + Vite
- **Styling**: Tailwind CSS v3 with custom Wine & Sand design tokens
- **Icons**: Lucide React
- **Voice / Audio**: Web Speech API (`SpeechRecognition` & `speechSynthesis`)
- **Routing**: React Router v7

---

## 📦 Getting Started & Local Development

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 1. Installation
```bash
cd smart-ai-campus
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 🔐 Database Design & Seed Data
The application includes relational models and seed data for:
- Users & Role Profiles (Student, Faculty, Admin, Operations)
- Timetables & Attendance Logs
- Campus Buildings & Sensor Nodes
- Library Catalog & Reservation Logs
- Transit Fleet & GPS Coordinates
- Helpdesk Issue Tickets & State Transitions
- RAG Knowledge Base Documents

---

## 🛡️ Privacy & Security Commitments
- **Role-Based Access Control**: Strict segregation of permissions across student and administrative views.
- **No Covert Biometrics**: Facial recognition surveillance and invasive biometrics are explicitly disallowed. Attendance is maintained through transparent authorized logs.
- **Data Minimization**: Student grievance and safety reports are handled through restricted access channels.

© 2026 Smart AI Campus. Built for collegiate excellence.
