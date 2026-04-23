# ⚡ Quick Start Guide

## One-Command Setup

```bash
# 1. Navigate to project folder
cd travel-planner

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

That's it! The app opens at `http://localhost:3000`

---

## 🔓 First Login

**Use ANY credentials to login:**
```
Email: demo@example.com
Password: password123
```

*(Any email + password combination works in demo mode)*

---

## 📁 Project Folder Structure Explained

```
src/
├── components/          ← Reusable UI pieces (Button, Input, etc.)
├── pages/              ← Full page components (Home, Login, etc.)
├── hooks/              ← Custom React hooks (useFetch, useDebounce)
├── context/            ← Global state (AppContext, TripsContext)
├── utils/              ← Helper functions and API setup
├── styles/             ← Global CSS and variables
├── App.jsx             ← Main app file with routing
└── index.js            ← Entry point
```

---

## 🎯 What Each Page Does

| Page | URL | Features |
|------|-----|----------|
| Login | `/login` | Mock authentication |
| Home | `/` | Search cities, check weather, create trips |
| Trip Details | `/trip/:id` | View, edit, delete trips |
| My Trips | `/my-trips` | Browse all saved trips with filters |

---

## 💾 Data Storage

All data is stored in **browser localStorage**:
- ✅ Persists after refresh
- ✅ Works offline
- ❌ Gets cleared if user clears browser data
- ❌ Not shared across devices

To view stored data in browser DevTools:
1. Right-click → Inspect
2. Go to "Application" tab
3. Click "Local Storage"
4. Check `trips`, `authToken`, `theme`

---

## 🌐 APIs Used

### 1. OpenWeatherMap (Weather)
- Fetches: Temperature, conditions, humidity, wind
- Endpoint: `api.openweathermap.org/data/2.5`
- Key: Already configured

### 2. REST Countries (Country Info)
- Fetches: Capital, region, languages, population
- Endpoint: `restcountries.com/v3.1`
- No key needed

### 3. GeoDB Cities (City Search)
- Fetches: City names, populations, coordinates
- Endpoint: `wft-geo-db.p.rapidapi.com`
- Key: Already configured

---

## 🛠️ Common Tasks

### Edit a Component
```javascript
// Example: Change button color in Button.jsx
// Find the .primary style in Button.module.css
// Change: background-color: var(--accent);
```

### Add a New Page
1. Create `src/pages/NewPage.jsx`
2. Import in `src/App.jsx`
3. Add route: `<Route path="/path" element={<NewPage />} />`

### Add New API Call
```javascript
// In src/utils/api.js, add:
export const newAPI = {
  fetchData: (id) =>
    axios.get(`https://api.example.com/data/${id}`)
};

// Use in component:
import { newAPI } from '../utils/api';
const { data } = useFetch(url);
```

### Change Theme Colors
Edit `src/styles/global.css`:
```css
:root {
  --accent: #0066ff;        /* Primary color */
  --text-primary: #1a1a1a;  /* Main text */
  --bg-primary: #ffffff;    /* Background */
}
```

---

## 🐛 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | `npm start -- --port 3001` |
| API calls failing | Check `.env` file for API keys |
| Changes not showing | Hard refresh: Ctrl+Shift+R |
| localStorage not working | Exit private/incognito mode |
| node_modules issues | `rm -rf node_modules && npm install` |

---

## 📦 Build & Deploy

### Create Production Build
```bash
npm run build
```
Creates `build/` folder with optimized files.

### Deploy to Vercel (1 minute)
1. Push code to GitHub
2. Go to vercel.com
3. Click "New Project" → Select your repo → Deploy

### Deploy to Netlify (1 minute)
1. Build: `npm run build`
2. Go to netlify.com → "New site from Git"
3. Select repo → Deploy

---

## 🔑 Important Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app, all routes defined here |
| `src/context/AppContext.jsx` | Auth & theme state |
| `src/context/TripsContext.jsx` | Trips storage & localStorage |
| `src/utils/api.js` | All API calls |
| `src/hooks/useFetch.js` | Fetch hook for API calls |
| `src/styles/global.css` | Theme colors and global styles |

---

## 📚 File Size Guide

After `npm run build`:
- Bundle size: ~120-150KB (gzipped)
- Load time: < 2 seconds on 4G
- Fully functional offline once loaded

---

## 🎓 Next Steps to Learn

1. ✅ Get it running
2. ✅ Try creating a trip
3. ✅ Toggle dark theme
4. ✅ Edit trip details
5. 📖 Read the main README.md for more info
6. 🔍 Open DevTools and inspect the code
7. 🎨 Try changing colors in global.css

---

## 🆘 Need Help?

1. **Check browser console** - F12 → Console tab for errors
2. **Check Network tab** - See API responses
3. **Check localStorage** - F12 → Application → Local Storage
4. **Read comments in code** - Each file has explanations

---

**You're all set! 🚀 Happy coding!**
