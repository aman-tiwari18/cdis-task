# 🧹 Cleanliness Dashboard (React + Vite)

This project is a **React + Vite** application built to promote and monitor cleanliness efforts across neighboring towns.  
It provides a real-time dashboard for recycling rates, garbage truck tracking, citizen complaints, and a gamified rivalry to encourage active participation.

---

## 🚀 Features

### ♻️ Recycling Dashboard
- Displays the recycling rate of each neighborhood/town.
- Provides a leaderboard to encourage towns to recycle more and compete with each other.

### 🚛 Live Garbage Truck Tracking
- Shows the **live locations** of garbage trucks moving around the town.
- Trucks that have **missed any pickup spot** are marked **red** on the map for quick identification.

### 📝 Citizen Complaints Table
- Lists complaints from citizens regarding cleanliness issues.
- Each complaint displays:
  - **Citizen name**
  - **Description of the issue**
  - **Status**: `pending`, `in progress`, or `resolved`
  - **Neighborhood**
  - **Date of complaint`
- Helps municipalities track and manage complaints effectively.

### 🏆 Gamified Rivalry
- Creates a **fun and friendly rivalry** between neighboring towns.
- Citizens can participate in cleanliness drives and earn **points** for their town.
- The **recycling leaderboard** updates dynamically based on performance.

---

## 🛠 Tech Stack
- **React** (UI)
- **Vite** (Development bundler with HMR)
- **ESLint** (Linting rules for cleaner code)

Two official Vite React plugins are available:
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) (uses Babel for Fast Refresh)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) (uses SWC for Fast Refresh)

---

## 🧑‍💻 Development Setup

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd <your-project-folder>
