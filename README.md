# 🧳 Smart Travel Planner Dashboard

A modern React application for planning travel trips with real-time weather, country information, and trip management. Built with a clean, maintainable codebase and modern best practices.

## ✨ Features

- **🔐 Authentication** - Mock authentication with protected routes
- **🌍 City Search** - Autocomplete city search with population data
- **🌤️ Weather Integration** - Real-time weather data using OpenWeatherMap API
- **🗺️ Country Info** - Detailed country information (capital, region, languages, population)
- **✈️ Trip Planning** - Create, edit, and manage trips with dates and notes
- **💾 Persistent Storage** - Save trips to localStorage for offline access
- **🌓 Dark/Light Theme** - Toggle between light and dark themes
- **📱 Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **⚡ Performance** - Optimized with debouncing, lazy loading, and error handling

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **State Management**: Context API
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Styling**: CSS Modules with CSS Variables
- **Build Tool**: Create React App

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd travel-planner
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment variables** (already included)
```bash
# .env file is already created with API keys
cat .env
```

### Running the Application

**Development Mode:**
```bash
npm start
```
- Opens at `http://localhost:3000`
- Watches for changes and auto-reloads
- Shows compilation errors in console

**Build for Production:**
```bash
npm run build
```
- Creates optimized production build in `build/` folder
- Minified code and assets
- Ready for deployment

## 📖 Project Structure

```
travel-planner/
├── public/
│   └── index.html                 # HTML entry point
├── src/
│   ├── components/               # Reusable React components
│   │   ├── Button.jsx            # Button component
│   │   ├── Button.module.css
│   │   ├── Input.jsx             # Input with autocomplete
│   │   ├── Input.module.css
│   │   ├── Header.jsx            # Header with nav and theme toggle
│   │   ├── Header.module.css
│   │   ├── WeatherCard.jsx       # Weather display component
│   │   ├── WeatherCard.module.css
│   │   └── ProtectedRoute.jsx    # Route protection wrapper
│   │
│   ├── pages/                    # Page components
│   │   ├── Login.jsx             # Login page
│   │   ├── Login.module.css
│   │   ├── Home.jsx              # Home/search page
│   │   ├── Home.module.css
│   │   ├── TripDetails.jsx       # Trip details & editing
│   │   ├── TripDetails.module.css
│   │   ├── MyTrips.jsx           # All trips listing
│   │   └── MyTrips.module.css
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── useFetch.js           # API fetching hook
│   │   └── useDebounce.js        # Debounce hook
│   │
│   ├── context/                  # Context API providers
│   │   ├── AppContext.jsx        # App state (auth, theme)
│   │   └── TripsContext.jsx      # Trips state & localStorage
│   │
│   ├── utils/
│   │   └── api.js                # API configuration & endpoints
│   │
│   ├── styles/
│   │   └── global.css            # Global styles & variables
│   │
│   ├── App.jsx                   # Main app component with routing
│   └── index.js                  # React entry point
│
├── .env                          # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🔑 API Keys & Services

The app integrates with three main APIs:

### 1. **OpenWeatherMap** (Weather Data)
- Endpoint: `https://api.openweathermap.org/data/2.5`
- Data: Current weather, temperature, conditions
- Key: Already configured in `src/utils/api.js`
- Free tier: 60 calls/minute

### 2. **REST Countries** (Country Information)
- Endpoint: `https://restcountries.com/v3.1`
- Data: Capital, region, languages, population, flags
- No authentication required
- Free tier: Unlimited

### 3. **GeoDB Cities** (City Search)
- Endpoint: `https://wft-geo-db.p.rapidapi.com/v1/geo`
- Data: City autocomplete, population, coordinates
- Key: Already configured
- Free tier: 1,500 calls/month

## 🔐 Authentication

The app uses **mock authentication**:

```javascript
// Any email + password combination works
Email: user@example.com
Password: any_password_here
```

### How It Works:
1. User enters credentials on login page
2. `AppContext.login()` stores a mock token in localStorage
3. `ProtectedRoute` checks for token and redirects to login if needed
4. User info is stored and displayed in header

To connect to a real backend:
1. Replace the `login` function in `src/context/AppContext.jsx`
2. Update it to call your actual API endpoint
3. Store the real JWT token instead of mock token

## 💾 Data Persistence

The app uses **localStorage** for saving data:

```javascript
// Trips are stored as JSON in localStorage
localStorage.setItem('trips', JSON.stringify(trips))

// Auth token
localStorage.setItem('authToken', token)

// Theme preference
localStorage.setItem('theme', 'light' | 'dark')

// Current user info
localStorage.setItem('currentUser', JSON.stringify(user))
```

**Data Structure Example:**
```javascript
{
  id: "1234567890",
  createdAt: "2024-01-15T10:30:00Z",
  city: "Paris",
  country: "France",
  startDate: "2024-02-01",
  endDate: "2024-02-08",
  notes: "Visit Eiffel Tower, Louvre Museum...",
  coordinates: { lat: 48.8566, lon: 2.3522 },
  weather: { /* OpenWeatherMap response */ },
  countryData: { /* REST Countries response */ }
}
```

## 🎨 Theme System

The app uses **CSS Variables** for theming:

```css
/* Light theme (default) */
--bg-primary: #ffffff;
--text-primary: #1a1a1a;
--accent: #0066ff;

/* Dark theme */
--bg-primary: #1a1a1a;
--text-primary: #ffffff;
--accent: #4d9fff;
```

Theme toggle in header:
- Stored in localStorage
- Applied to `<html>` element via `data-theme` attribute
- All components automatically respond to theme changes

## 🪝 Custom Hooks

### `useFetch(url, options)`
Handles API calls with loading, error, and data states:

```javascript
const { data, loading, error, setData } = useFetch(url);

if (loading) return <Spinner />;
if (error) return <Error message={error} />;
return <Component data={data} />;
```

### `useDebounce(value, delay)`
Debounces value changes (useful for search):

```javascript
const debouncedSearch = useDebounce(searchInput, 300);

// This won't trigger API calls for every keystroke
// Only triggers after user stops typing for 300ms
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

**Easiest Option:**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repo
5. Click "Deploy"
6. Done! 🎉

**Manual Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

**Option 1: Git Integration (Easiest)**
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repo
5. Build command: `npm run build`
6. Publish folder: `build`
7. Click "Deploy site"

**Option 2: Manual Upload**
```bash
# Build the app
npm run build

# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### Deploy to GitHub Pages

```bash
# Update package.json
"homepage": "https://yourusername.github.io/travel-planner"

# Install gh-pages
npm install --save-dev gh-pages

# Update package.json scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

### Environment Variables for Deployment

For **Vercel**:
- Go to Project Settings → Environment Variables
- Add: `REACT_APP_WEATHER_API_KEY`, `REACT_APP_GEODB_API_KEY`

For **Netlify**:
- Go to Settings → Build & Deploy → Environment
- Add same variables

For **GitHub Pages**:
- Add to GitHub Secrets
- Update deployment workflow if using Actions

## 📝 Code Examples

### Creating a Trip
```javascript
const { addTrip } = useTrips();

const newTrip = addTrip({
  city: 'Tokyo',
  country: 'Japan',
  startDate: '2024-03-01',
  endDate: '2024-03-08',
  coordinates: { lat: 35.6762, lon: 139.6503 },
  weather: weatherData,
  notes: 'Visit temples and try street food'
});
```

### Using useFetch Hook
```javascript
const { data: weather, loading, error } = useFetch(
  'https://api.openweathermap.org/data/2.5/weather?q=Paris&...'
);

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;
return <div>Temperature: {weather.main.temp}°C</div>;
```

### Theme Toggle
```javascript
const { theme, toggleTheme } = useAppContext();

return (
  <button onClick={toggleTheme}>
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
);
```

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### API calls failing
- Check internet connection
- Verify API keys in `.env`
- Check browser console for CORS errors
- Rate limits: Wait a minute and retry

### localStorage not working
- Ensure you're not in private/incognito mode
- Check browser storage quota
- Try clearing cache: DevTools → Application → Clear Storage

### Styling issues
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check CSS variables in DevTools
- Verify CSS Modules are imported correctly

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [CSS Modules](https://create-react-app.dev/docs/adding-a-css-modules-stylesheet/)
- [Context API](https://react.dev/learn/passing-data-deeply-with-context)
- [Axios Documentation](https://axios-http.com)

## 📊 Performance Tips

1. **Debounce searches** - Already implemented with `useDebounce`
2. **Lazy load routes** - Use `React.lazy()` for route components
3. **Image optimization** - Use WebP format for images
4. **Minimize re-renders** - Use `useCallback` and `useMemo`
5. **Bundle analysis** - Use `npm install -g webpack-bundle-analyzer`

## 🔄 What to Do Next

After getting familiar with the app:

1. **Add more features:**
   - Photo uploads for trips
   - Travel bucket list
   - Trip cost tracking
   - Packing checklist

2. **Backend integration:**
   - Replace localStorage with database
   - Use real authentication (JWT)
   - Add user accounts
   - Cloud storage for images

3. **Performance:**
   - Code splitting
   - Image lazy loading
   - Service workers (PWA)

4. **Testing:**
   - Unit tests with Jest
   - Component tests with React Testing Library
   - E2E tests with Cypress

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and improve the project!

---

**Happy Traveling! 🌍✈️**

Have questions? Check the code comments or open an issue!
