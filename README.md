# Home Network Med Tracker

A full-stack medication tracking web application designed to run on a local home network (LAN), allowing household members or caregivers to log medication doses, monitor daily limits, and check when the next dose is due from any device on the network.

---

## Features

- **Medication Dashboard:** View active medications, dosages, optional administration notes, previous dose timestamps, and daily intake counts.
- **Smart Dose Scheduling:**
  - Automatically calculates the next due time based on hourly frequency (rounded up to the nearest 15-minute interval).
  - Enforces daily dose caps (`Allowed Times per day`) and defers the next available dose to **5:00 AM** the following day once the daily limit is reached.
  - Prevents early logging if a medication is not yet due.
- **Automated Daily Reset:** Automatically resets daily `timesTaken` counters to `0` at midnight every day.
- **Dispersal Audit Log:** Records a timestamped history (`DispersalLog`) every time a dose is logged.
- **LAN Accessible:** Configured out of the box to bind to `0.0.0.0` so phones, tablets, and other computers on the same Wi-Fi network can access the tracker.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend:** Node.js, Express 5, TypeScript (`tsx`)
- **Database & ORM:** SQLite with Prisma ORM
- **Dev Tooling:** `concurrently` for running the backend and frontend together

---

## Project Structure

```text
MedTracker-main/
├── backend/
│   ├── prisma/
│   │   ├── migrations/      # SQLite database migrations
│   │   ├── dev.db           # Local SQLite database file
│   │   └── schema.prisma    # Medication & DispersalLog models
│   ├── src/
│   │   └── index.ts         # Express API routes & midnight reset scheduler
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── AddMedModal.tsx     # Modal form for adding medications
│   │   │   └── MedicationList.tsx  # Main list view & dose logging logic
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── vite.config.ts       # Vite server & /api proxy configuration
│   └── package.json
└── package.json             # Root scripts for concurrent development
