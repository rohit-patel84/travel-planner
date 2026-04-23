# 💻 Development Guide

This guide helps you understand the codebase and make modifications.

---

## 🎯 Architecture Overview

The app uses a simple but scalable architecture:

```
User Interface (React Components)
       ↓
  Context API (Global State)
       ↓
  Custom Hooks (Data & Logic)
       ↓
  API Services (External APIs)
       ↓
  localStorage (Persistence)
```

### Why This Design?
- **Simple**: No Redux needed for this scale
- **Scalable**: Easy to add features
- **Readable**: Comments explain each part
- **Maintainable**: Clear separation of concerns

---

## 📚 Understanding Each Layer

### 1. Components (`src/components/`)
Reusable UI pieces:

```javascript
// Button.jsx - A simple button component
<Button variant="primary" size="lg" onClick={handleClick}>
  Click me
</Button>
```

**Key Points:**
- One component per file
- Props for customization
- Styles in separate `.module.css` files
- Easy to test and reuse

### 2. Pages (`src/pages/`)
Full page components:

```javascript
// Home.jsx - Complete page with logic
export const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { trips, addTrip } = useTrips();
  // ... page logic here
};
```

**Key Points:**
- Use hooks for state and effects
- Handle API calls here
- Pass data to components
- Handle user interactions

### 3. Hooks (`src/hooks/`)
Custom React hooks for reusable logic:

```javascript
// useFetch.js - Makes API calls
const { data, loading, error } = useFetch(url);

// useDebounce.js - Delays value updates
const debouncedValue = useDebounce(value, 500);
```

**When to create a hook:**
- Logic used in multiple components
- Complex state management
- Side effects (API calls, localStorage)

### 4. Context (`src/context/`)
Global state management:

```javascript
// AppContext.jsx - App-wide state
const { theme, toggleTheme, isAuthenticated, login, logout } = useAppContext();

// TripsContext.jsx - Trips data
const { trips, addTrip, updateTrip, deleteTrip } = useTrips();
```

**When to use Context:**
- Data needed across multiple pages
- User authentication
- App preferences (theme, language)
- Data persistence

### 5. Utils (`src/utils/`)
Helper functions and API setup:

```javascript
// api.js - Configure all API endpoints
weatherAPI.getCurrentWeather(city)
countriesAPI.getCountryByName(name)
geodbAPI.searchCities(query)
```

**Benefits:**
- Centralized API configuration
- Easy to change endpoints
- Error handling in one place
- API keys in one file

---

## 🔄 Data Flow Example

Let's trace how a trip is created:

```
User enters city name in search input
      ↓
Input component calls useDebounce hook (wait 300ms)
      ↓
useFetch hook calls API with debounced query
      ↓
API returns city suggestions
      ↓
User clicks on a city
      ↓
Home page calls weatherAPI and countriesAPI
      ↓
Weather & country data displayed
      ↓
User clicks "Create Trip" button
      ↓
trips.addTrip() called (from TripsContext)
      ↓
New trip stored in localStorage
      ↓
Trip appears in MyTrips page
```

---

## 🔧 Adding a New Feature

### Example: Add trip budget tracking

**Step 1: Update Trip Data Structure**
```javascript
// src/context/TripsContext.jsx
const addTrip = (tripData) => {
  const newTrip = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    budget: 0,          // ← Add this
    spent: 0,           // ← Add this
    ...tripData,
  };
  setTrips(prev => [newTrip, ...prev]);
  return newTrip;
};
```

**Step 2: Create Budget Component**
```javascript
// src/components/BudgetTracker.jsx
export const BudgetTracker = ({ budget, spent }) => {
  const remaining = budget - spent;
  const percentage = (spent / budget) * 100;

  return (
    <div className={styles.tracker}>
      <h3>Budget Tracker</h3>
      <p>Spent: ${spent} / ${budget}</p>
      <div className={styles.bar}>
        <div style={{width: `${percentage}%`}} />
      </div>
      <p>Remaining: ${remaining}</p>
    </div>
  );
};
```

**Step 3: Use in Trip Details**
```javascript
// src/pages/TripDetails.jsx
import { BudgetTracker } from '../components/BudgetTracker';

export const TripDetailsPage = () => {
  const trip = getTripById(tripId);
  
  return (
    <div>
      <BudgetTracker budget={trip.budget} spent={trip.spent} />
      {/* Rest of page */}
    </div>
  );
};
```

**Step 4: Add UI to edit budget**
```javascript
// In TripDetailsPage, in the edit form:
{isEditing && (
  <input
    type="number"
    value={editForm.budget}
    onChange={e => setEditForm({...editForm, budget: e.target.value})}
    placeholder="Budget amount"
  />
)}
```

---

## 🎨 Styling Guide

### CSS Modules
Each component has its own stylesheet:

```css
/* Button.module.css */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.primary {
  background-color: var(--accent);
  color: white;
}

.md {
  font-size: 1rem;
}
```

Import in component:
```javascript
import styles from './Button.module.css';

<button className={`${styles.btn} ${styles.primary}`} />
```

### CSS Variables
Global variables for consistency:

```css
/* In global.css */
:root {
  --accent: #0066ff;
  --text-primary: #1a1a1a;
  --bg-primary: #ffffff;
}

/* Use anywhere */
.element {
  color: var(--text-primary);
  background: var(--bg-primary);
}

/* Change for dark theme */
[data-theme="dark"] {
  --text-primary: #ffffff;
  --bg-primary: #1a1a1a;
}
```

### Responsive Design
Use `@media` queries:

```css
.container {
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
  }
}
```

---

## 🚀 Performance Tips

### 1. Use useCallback for Event Handlers
```javascript
// ❌ Bad - Creates new function every render
const handleClick = () => doSomething();

// ✅ Good - Reuses same function
const handleClick = useCallback(() => {
  doSomething();
}, []);
```

### 2. Use useMemo for Expensive Calculations
```javascript
// ❌ Bad - Recalculates every render
const expensiveValue = calculateSomething(data);

// ✅ Good - Only recalculates if data changes
const expensiveValue = useMemo(
  () => calculateSomething(data),
  [data]
);
```

### 3. Debounce Search Inputs (Already done!)
```javascript
// In Home.jsx, we debounce search:
const debouncedSearch = useDebounce(searchQuery, 300);

// This prevents API calls for every keystroke
```

### 4. Lazy Load Routes
```javascript
// Instead of importing everything at top:
const HomePage = lazy(() => import('./pages/Home'));
const TripDetailsPage = lazy(() => import('./pages/TripDetails'));

// Then in routes:
<Suspense fallback={<Loading />}>
  <HomePage />
</Suspense>
```

### 5. Check Bundle Size
```bash
# Analyze what's in your bundle
npm install -g webpack-bundle-analyzer
npm run build
```

---

## 🧪 Testing Ideas

### Unit Tests (Component)
```javascript
// Button.test.jsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

### Integration Tests (Page)
```javascript
// Home.test.jsx
test('user can search for city and create trip', () => {
  // 1. Render page
  // 2. Type in search
  // 3. Click suggestion
  // 4. Click create trip
  // 5. Check if trip created
});
```

### E2E Tests (Full flow)
```javascript
// Using Cypress
it('complete trip creation flow', () => {
  cy.visit('http://localhost:3000');
  cy.get('[data-testid=search-input]').type('Paris');
  cy.contains('Paris, FR').click();
  cy.get('[data-testid=create-trip]').click();
  cy.url().should('include', '/trip/');
});
```

---

## 🔒 Security Considerations

### Don't commit API keys
```bash
# .env file should NOT be committed
# Only .env.example with dummy values

# In .gitignore:
.env
.env.local
```

### Validate user input
```javascript
// ❌ Bad - No validation
const addTrip = (data) => {
  trips.push(data);
};

// ✅ Good - Validate before use
const addTrip = (data) => {
  if (!data.city || !data.country) {
    throw new Error('City and country required');
  }
  trips.push(data);
};
```

### Protect sensitive data
```javascript
// ❌ Bad - Password visible
const user = { email, password };

// ✅ Good - Never store password
const user = { email, id };
localStorage.setItem('user', JSON.stringify(user));
```

---

## 📝 Code Comments Guide

Write comments like this:

```javascript
// What: What does this do?
// Why: Why do we do it this way?
// How: How does it work?

// ❌ Bad
const x = y + z; // add

// ✅ Good
// Calculate trip duration in days by subtracting start from end date
const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
```

---

## 🐛 Debugging Tips

### Use Browser DevTools

1. **Console Tab**
   - See console.log() output
   - Check for errors (red text)
   - Run code directly

2. **Elements/Inspector Tab**
   - Inspect HTML structure
   - Check CSS applied
   - Edit HTML/CSS temporarily

3. **Network Tab**
   - See API requests
   - Check response data
   - Check status codes

4. **Application Tab**
   - View localStorage data
   - Check cookies
   - Storage usage

### Add Debug Logs
```javascript
// Add before state updates
console.log('Before update:', trip);
updateTrip(id, updates);
console.log('After update:', getTripById(id));
```

### Use React DevTools Extension
- Install from Chrome Web Store
- See component hierarchy
- Inspect props and state
- Track re-renders

---

## 📚 File Naming Convention

```
✅ Good:
- HomePage.jsx (PascalCase for components)
- tripService.js (camelCase for utilities)
- Button.module.css (descriptive names)
- useFetch.js (camelCase with 'use' prefix for hooks)

❌ Bad:
- home-page.jsx (kebab-case)
- TripService.js (PascalCase for utilities)
- styles.css (too generic)
- FetchData.js (not 'use' prefix)
```

---

## 🔄 Git Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Add budget tracking feature"

# Push to GitHub
git push origin main

# Create pull request on GitHub (optional for teams)
```

---

## 🎓 Resources to Learn More

- [React Best Practices](https://react.dev/learn)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [React Hooks](https://react.dev/reference/react)
- [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)

---

## 💡 Common Patterns in This Codebase

### Pattern 1: Fetch Data with Loading State
```javascript
const { data, loading, error } = useFetch(url);

if (loading) return <Spinner />;
if (error) return <Error message={error} />;
return <Display data={data} />;
```

### Pattern 2: Form Handling
```javascript
const [form, setForm] = useState({ name: '', email: '' });

const handleChange = (e) => {
  setForm({...form, [e.target.name]: e.target.value});
};

<input name="email" onChange={handleChange} value={form.email} />
```

### Pattern 3: Context Usage
```javascript
const { state, action } = useContext(SomeContext);

// Or with custom hook:
const { state, action } = useSomeContext();
```

---

**Keep learning and building! 🚀**
