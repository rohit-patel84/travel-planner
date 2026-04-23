# ⚡ Quick Reference Cheat Sheet

Fast lookup for common commands and patterns.

---

## 🚀 Getting Started

```bash
# Navigate to project
cd travel-planner

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Login with ANY credentials
Email: demo@example.com
Password: password123
```

---

## 📁 File Locations

| What | Where |
|-----|-------|
| Components | `src/components/` |
| Pages | `src/pages/` |
| Hooks | `src/hooks/` |
| Context | `src/context/` |
| Styles | `src/styles/global.css` |
| APIs | `src/utils/api.js` |
| Routing | `src/App.jsx` |
| HTML | `public/index.html` |
| Config | `.env` |

---

## 🎨 CSS Variables (for theming)

```css
/* Light theme (default) */
--bg-primary: #ffffff
--text-primary: #1a1a1a
--accent: #0066ff
--border-color: #e0e0e0

/* Dark theme (auto in dark mode) */
--bg-primary: #1a1a1a
--text-primary: #ffffff
--accent: #4d9fff
```

Change these in `src/styles/global.css`

---

## 🎯 Component Usage

### Button
```jsx
import { Button } from '../components/Button';

<Button variant="primary" size="lg" onClick={handleClick}>
  Click me
</Button>

// Variants: primary, secondary, ghost, danger
// Sizes: sm, md, lg
```

### Input
```jsx
import { Input } from '../components/Input';

<Input
  label="City"
  placeholder="Search cities..."
  value={search}
  onChange={setSearch}
  icon={MapPin}
  suggestions={suggestions}
  onSuggestionSelect={handleSelect}
/>
```

### WeatherCard
```jsx
import { WeatherCard } from '../components/WeatherCard';

<WeatherCard 
  weather={weatherData}
  city="Paris"
  country="France"
/>
```

---

## 🎣 Custom Hooks

### useFetch
```jsx
import { useFetch } from '../hooks/useFetch';

const { data, loading, error } = useFetch(url);

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;
return <div>{data}</div>;
```

### useDebounce
```jsx
import { useDebounce } from '../hooks/useDebounce';

const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);

// debouncedSearch updates 300ms after user stops typing
```

---

## 🔄 Context Usage

### AppContext (Auth & Theme)
```jsx
import { useAppContext } from '../context/AppContext';

const {
  theme,           // 'light' or 'dark'
  toggleTheme,     // function
  isAuthenticated, // boolean
  currentUser,     // { id, email, name }
  login,           // function
  logout           // function
} = useAppContext();
```

### TripsContext (Trips Data)
```jsx
import { useTrips } from '../context/TripsContext';

const {
  trips,        // array of all trips
  addTrip,      // (data) => trip
  updateTrip,   // (id, updates) => void
  deleteTrip,   // (id) => void
  getTripById   // (id) => trip
} = useTrips();
```

---

## 🌐 API Calls

### Weather
```jsx
import { weatherAPI } from '../utils/api';

const response = await weatherAPI.getCurrentWeather('Paris');
// Returns: { coord, weather, main, wind, ... }
```

### Countries
```jsx
import { countriesAPI } from '../utils/api';

const response = await countriesAPI.getCountryByName('France');
// Returns: { name, capital, region, population, ... }
```

### Cities
```jsx
import { geodbAPI } from '../utils/api';

const response = await geodbAPI.searchCities('Par');
// Returns: { data: [ { name, population, lat, lon } ] }
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile first approach */
.element {
  /* Default: mobile (0px - 480px) */
  display: block;
}

@media (min-width: 480px) {
  /* Tablet: 480px - 768px */
  .element { display: flex; }
}

@media (min-width: 768px) {
  /* Desktop: 768px+ */
  .element { display: grid; }
}
```

---

## 🔐 Authentication Flow

```jsx
// Login
const { login } = useAppContext();
const success = login(email, password);

// Check if authenticated
const { isAuthenticated } = useAppContext();

// Logout
const { logout } = useAppContext();
logout();

// Protect a route
<ProtectedRoute>
  <SomeComponent />
</ProtectedRoute>
```

---

## 💾 localStorage API

```javascript
// Save data
localStorage.setItem('key', JSON.stringify(value));

// Get data
const value = JSON.parse(localStorage.getItem('key'));

// Delete data
localStorage.removeItem('key');

// Clear all
localStorage.clear();

// Check in DevTools
// F12 → Application → Local Storage
```

---

## 🎨 Common CSS Patterns

### Flexbox
```css
.container {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}
```

### Grid
```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
```

### Hover State
```css
.button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Animation
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fadeIn 0.3s ease-out;
}
```

---

## 🧪 React Patterns

### Form Handling
```jsx
const [form, setForm] = useState({ name: '', email: '' });

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  // Use form data
};

<form onSubmit={handleSubmit}>
  <input name="email" onChange={handleChange} />
</form>
```

### Conditional Rendering
```jsx
{condition && <Component />}
{condition ? <A /> : <B />}
{items.length > 0 ? <List /> : <Empty />}
```

### Array Methods
```jsx
// Map
{trips.map(trip => <TripCard key={trip.id} trip={trip} />)}

// Filter
const upcoming = trips.filter(t => new Date(t.startDate) > new Date());

// Find
const trip = trips.find(t => t.id === tripId);

// Sort
trips.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
```

---

## 🔍 Debugging Commands

```javascript
// In browser DevTools Console (F12):

// Check localStorage
console.log(JSON.parse(localStorage.getItem('trips')));

// Check authentication
console.log(localStorage.getItem('authToken'));

// Check current theme
console.log(document.documentElement.getAttribute('data-theme'));

// Check CSS variable
getComputedStyle(document.documentElement)
  .getPropertyValue('--accent');

// Check component state (React DevTools needed)
console.log($r.props);

// Network request simulation
fetch('https://api.openweathermap.org/data/2.5/weather?q=Paris&...')
  .then(r => r.json())
  .then(d => console.log(d));
```

---

## 📊 Data Structures

### Trip Object
```javascript
{
  id: "1234567890",
  createdAt: "2024-01-15T10:30:00Z",
  city: "Paris",
  country: "France",
  startDate: "2024-02-01",
  endDate: "2024-02-08",
  notes: "Visit Eiffel Tower...",
  coordinates: { lat: 48.8566, lon: 2.3522 },
  weather: { /* OpenWeatherMap response */ },
  countryData: { /* REST Countries response */ }
}
```

### User Object
```javascript
{
  id: "1",
  email: "user@example.com",
  name: "user"
}
```

### Weather Object
```javascript
{
  coord: { lat: 48.8566, lon: 2.3522 },
  weather: [{ main: "Clouds", description: "overcast clouds", icon: "04d" }],
  main: { temp: 15, feels_like: 13, humidity: 65 },
  wind: { speed: 5.2 }
}
```

---

## 🚀 Common Tasks

### Change Accent Color
Edit `src/styles/global.css`:
```css
:root {
  --accent: #ff6b6b; /* Change to your color */
}
```

### Add a New API
In `src/utils/api.js`:
```javascript
export const newAPI = {
  fetchData: (id) =>
    axios.get(`https://api.example.com/data/${id}`)
};

// Use in component:
import { newAPI } from '../utils/api';
const { data } = useFetch(url);
```

### Create a New Page
1. Create `src/pages/NewPage.jsx`
2. Import in `src/App.jsx`
3. Add route:
```jsx
<Route path="/path" element={<NewPage />} />
```

### Add Form Validation
```javascript
const validate = (email, password) => {
  if (!email) return 'Email required';
  if (!password) return 'Password required';
  if (!email.includes('@')) return 'Invalid email';
  if (password.length < 6) return 'Password too short';
  return null;
};

const error = validate(email, password);
if (error) { setError(error); return; }
```

---

## 📦 Useful Commands

```bash
# Development
npm start                    # Start dev server
npm run build               # Build for production
npm test                    # Run tests

# Maintenance
npm install                 # Install dependencies
npm update                  # Update packages
npm cache clean --force     # Clear npm cache
npm list                    # Show installed packages

# Troubleshooting
rm -rf node_modules         # Delete node_modules
rm package-lock.json        # Delete lock file
npm install                 # Reinstall everything

# Different port
npm start -- --port 3001

# Environment
npm start                   # Uses .env file
NODE_ENV=production npm run build
```

---

## 🌐 Useful Links

| Resource | Link |
|----------|------|
| React Docs | https://react.dev |
| React Router | https://reactrouter.com |
| MDN Web Docs | https://developer.mozilla.org |
| OpenWeatherMap | https://openweathermap.org |
| REST Countries | https://restcountries.com |
| GeoDB Cities | https://rapidapi.com/wirefreethought/api/geodb-cities |
| Axios Docs | https://axios-http.com |
| CSS Variables | https://developer.mozilla.org/en-US/docs/Web/CSS/--* |

---

## 🎯 Performance Tips

```javascript
// Use useCallback for event handlers
const handleClick = useCallback(() => {
  doSomething();
}, []);

// Use useMemo for expensive calculations
const memoized = useMemo(
  () => expensiveFunction(data),
  [data]
);

// Debounce search
const debouncedSearch = useDebounce(search, 300);

// Lazy load components
const Component = lazy(() => import('./Component'));

// Use Suspense
<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
```

---

## 🔐 Security Checklist

- [ ] Never commit API keys (use .env)
- [ ] Validate all user input
- [ ] Don't store passwords
- [ ] Use HTTPS in production
- [ ] Sanitize user data
- [ ] Check authentication before sensitive operations
- [ ] Use environment variables for secrets

---

## ✅ Testing Checklist

- [ ] Can login with any credentials
- [ ] Can search for cities
- [ ] Weather displays correctly
- [ ] Can create/edit/delete trips
- [ ] Data persists after refresh
- [ ] Dark theme works
- [ ] Mobile responsive
- [ ] No console errors
- [ ] All links work
- [ ] Form validation works

---

**Save this file for quick reference during development!** 🚀

Print it or keep it in another window while coding.
