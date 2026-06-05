# HabitX AI - Premium AI Habit Tracker

HabitX AI is a production-level, AI-powered habit tracking platform designed to transform your life through intelligent coaching, gamification, and advanced productivity tools.

## ✨ Features

- **AI Life Coach**: Personalized insights and motivational chat using Google Gemini.
- **Premium Dashboard**: High-end glassmorphism UI with real-time analytics.
- **Gamification**: XP system, levels, coins, and a digital pet companion that reacts to your progress.
- **Deep Work Focus**: Pomodoro timer with ambient soundscapes.
- **Smart Analytics**: Consistency heatmaps, performance forecasting, and habit DNA analysis.
- **Community**: Real-time social feed and global challenges.

## 🚀 Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS v4, Framer Motion, Zustand, Recharts.
- **Backend**: Node.js, Express, MongoDB, Socket.io.
- **AI Engine**: Google Gemini API.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (Running locally or Atlas)

### Backend Setup
1. Navigate to `backend/`
2. Create a `.env` file based on the provided logic:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/habitx_ai
   JWT_SECRET=your_secret
   GEMINI_API_KEY=your_key
   ```
3. Run `npm install`
4. Start the server: `npm run dev` (uses nodemon) or `node index.js`

### Frontend Setup
1. Navigate to `frontend/`
2. Run `npm install`
3. Start the dev server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## 📸 Preview
*The application features a dark-themed premium SaaS aesthetic with Apple-level micro-interactions.*

---

Created by HabitX Team.
