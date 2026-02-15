# Neo-Brutalist Habit Tracker

A production-ready, full-stack Habit Tracker with a bold Neo-Brutalist design system.

## 🚀 How to run in VS Code

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **VS Code**
- A **Supabase** account (for backend)

### 2. Setup
1. Open this folder in VS Code.
2. Open the terminal in VS Code (`Ctrl + ` ` or `Cmd + ` `).
3. Install dependencies:
   ```bash
   npm install
   ```

### 3. Backend Configuration (Supabase)
1. Create a new project on [Supabase](https://supabase.com).
2. Run the SQL schema found in `supabase/schema.sql` in the Supabase SQL Editor.
3. Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 4. Running the App
1. In the terminal, start the development server:
   ```bash
   npm run dev
   ```
2. Click the link in the terminal (usually `http://localhost:5173`) to open the app.

### 5. Production Build
To create a production build, run:
   ```bash
   npm run build
   ```

## 🎨 Design System
- **Thick Borders**: 3-4px black borders.
- **Hard Shadows**: 6px offset, no blur.
- **Vibrant Palette**: Electric Blue, Neon Green, Golden Yellow, Coral Red.
- **Typography**: Bold, uppercase headers with Inter/SF Pro fonts.

## ✨ Features
- **Auth**: Email/Password login and signup via Supabase.
- **Habits**: Create habits with icons, categories, and multiple daily goals.
- **Streaks**: Real-time streak calculation based on goal completion.
- **Analytics**: Weekly activity and success rate charts.
- **Dark Mode**: High-contrast dark theme with colored shadows.
