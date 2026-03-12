# LifeGuards 360 - Project Setup and Documentation

## Overview
LifeGuards 360 is a professional healthcare emergency management web platform. It integrates a responsive frontend, a Python Flask robust API backend, Supabase (PostgreSQL) for scalable database operations, and real-time features like IoT health monitoring and Emergency Ambulance tracking.

## Folder Structure Explanation

```
LifeGuards 360/
│
├── backend/                       # Python Flask API & Backend logic
│   ├── app.py                     # Main application entry point (Server, Routes, WebSockets)
│   ├── config.py                  # Environment configurations for Supabase & JWT
│   ├── .env                       # Environment variables (To be updated with real keys)
│   ├── requirements.txt           # Python dependencies (Flask, Supabase, JWT, SocketIO)
│   ├── database_schema.sql        # Supabase PostgreSQL Table initialization scripts
│   ├── routes/                    # API Endpoints (Modular Blueprints)
│   │   ├── auth.py                # Login/Register endpoints & Password validation
│   │   ├── emergency.py           # Emergency SOS Trigger, Ambulance Tracking API
│   │   └── iot.py                 # REST APIs to receive metrics from ESP32/IoT
│   └── services/                  # External services like Database Clients
│       └── supabase_client.py     # Supabase connection setup
│
└── frontend/                      # User Interface built with HTML, CSS, Vanilla JS
    ├── index.html                 # Main Landing Page / Public Facing Site
    ├── css/
    │   └── style.css              # Global styles, Themes (Blue/White UI), Animations
    ├── js/
    │   ├── main.js                # Global frontend functionalities ( Emergency SOS interactions )
    │   └── voice.js               # Web Speech API Integration for Voice Commands
    └── dashboards/                # Role-specific dashboard pages
        ├── patient.html           # Patient Dashboard (QR code, Bookings)
        ├── doctor.html            # Doctor Dashboard (Appointments)
        ├── admin.html             # Super Admin Stats Overview
        ├── emergency_monitor.html # Live Ambulance & Emergency Dashboard
        └── iot_monitor.html       # Patient IoT Real-Time Monitoring Interface
```

## How to setup the Backend

1. **Navigate to backend folder**:
   ```bash
   cd backend
   ```
2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Database Configuration**:
   - Go to [Supabase](https://supabase.com/) and create a new project.
   - Run the SQL scripts in `backend/database_schema.sql` inside your Supabase SQL Editor.
   - Copy your `URL` and `Anon Key`. Put them in the `backend/.env` file.
4. **Run Server**:
   ```bash
   python app.py
   ```
   The API will run at `http://localhost:5000`

## How to test the Frontend
Simply double-click the `frontend/index.html` file or run it via a Live Server extension in VS Code.

### Voice Commands
On the `index.html` page, click the Microphone button and try these commands:
- `"Book Doctor"` -> Navigates to Patient Dashboard
- `"Emergency"` or `"Help"` -> Triggers SOS Alert
- `"Check Heart Rate"` -> Navigates to IoT Dashboard

## IoT ESP32 Details
To connect ESP32 (Fall Detection MPU6050 & Heart Rate), write a simple C++ sketch in Arduino IDE that makes a `POST` request to `http://YOUR_SERVER_IP:5000/api/iot/data` with JSON payload:
```json
{
   "patient_id": "UUID-FROM-DATABASE",
   "heart_rate": 75,
   "spo2": 98,
   "fall_detected": false
}
```
