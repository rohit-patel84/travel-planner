# 🚀 Feature Expansion Guide

Learn how to add new features to your Travel Planner app.

---

## 📋 Quick Feature Ideas

Here are popular features you could add:

1. **Trip Expenses Tracker** - Track spending on trips
2. **Photo Gallery** - Upload & store trip photos
3. **Packing Checklist** - Plan what to pack
4. **Ratings & Reviews** - Rate cities/trips
5. **Trip Timeline** - Visual schedule of activities
6. **Budget Planning** - Set and track trip budget
7. **Activity Finder** - Find things to do
8. **Travel Map** - Show trips on a map
9. **Sharing** - Share trips with friends
10. **Recommendations** - Suggest activities

---

## 🎯 Step-by-Step: Add Trip Expenses Feature

This example shows how to add a complete feature from scratch.

### Step 1: Update Trip Data Structure

```javascript
// src/context/TripsContext.jsx
const addTrip = (tripData) => {
  const newTrip = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...tripData,
    expenses: [],          // NEW: Track expenses
    totalBudget: 0,        // NEW: Budget tracking
    totalSpent: 0,         // NEW: Sum of expenses
  };
  setTrips(prev => [newTrip, ...prev]);
  return newTrip;
};

// Add method to update expenses
const addExpense = useCallback((tripId, expense) => {
  setTrips(prev =>
    prev.map(trip =>
      trip.id === tripId
        ? {
            ...trip,
            expenses: [...trip.expenses, {
              id: Date.now(),
              ...expense,
              createdAt: new Date().toISOString()
            }],
            totalSpent: trip.totalSpent + expense.amount
          }
        : trip
    )
  );
}, []);

const removeExpense = useCallback((tripId, expenseId) => {
  setTrips(prev =>
    prev.map(trip =>
      trip.id === tripId
        ? {
            ...trip,
            expenses: trip.expenses.filter(e => e.id !== expenseId),
            totalSpent: trip.totalSpent - 
              (trip.expenses.find(e => e.id === expenseId)?.amount || 0)
          }
        : trip
    )
  );
}, []);

// Add to provider exports
const value = {
  trips,
  addTrip,
  updateTrip,
  deleteTrip,
  getTripById,
  addExpense,      // NEW
  removeExpense    // NEW
};
```

### Step 2: Create Expense Component

```javascript
// src/components/ExpenseTracker.jsx
import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { Button } from './Button';
import styles from './ExpenseTracker.module.css';

export const ExpenseTracker = ({ trip, onAddExpense, onRemoveExpense }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    category: 'food',
    description: '',
    amount: ''
  });

  const categories = ['Food', 'Transport', 'Accommodation', 'Activities', 'Other'];
  const remaining = trip.totalBudget - trip.totalSpent;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddExpense({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    setFormData({ category: 'food', description: '', amount: '' });
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.summary}>
        <div className={styles.card}>
          <p className={styles.label}>Budget</p>
          <p className={styles.value}>${trip.totalBudget}</p>
        </div>
        <div className={styles.card}>
          <p className={styles.label}>Spent</p>
          <p className={styles.spent}>${trip.totalSpent}</p>
        </div>
        <div className={styles.card}>
          <p className={styles.label}>Remaining</p>
          <p className={remaining >= 0 ? styles.positive : styles.negative}>
            ${remaining}
          </p>
        </div>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progress}
          style={{
            width: `${Math.min((trip.totalSpent / trip.totalBudget) * 100, 100)}%`
          }}
        />
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            {categories.map(cat => (
              <option key={cat} value={cat.toLowerCase()}>{cat}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            step="0.01"
          />

          <Button type="submit" variant="primary">Add Expense</Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </Button>
        </form>
      )}

      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          variant="secondary"
          style={{ marginBottom: '20px' }}
        >
          <Plus size={18} /> Add Expense
        </Button>
      )}

      <div className={styles.expenses}>
        {trip.expenses.map(expense => (
          <div key={expense.id} className={styles.expenseItem}>
            <div>
              <p className={styles.category}>{expense.category}</p>
              <p className={styles.description}>{expense.description}</p>
            </div>
            <div className={styles.right}>
              <p className={styles.amount}>${expense.amount}</p>
              <button
                onClick={() => onRemoveExpense(expense.id)}
                className={styles.deleteBtn}
                title="Delete expense"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
```

### Step 3: Create CSS Module

```css
/* src/components/ExpenseTracker.module.css */
.container {
  background-color: var(--bg-secondary);
  border-radius: 12px;
  padding: 24px;
  margin: 20px 0;
}

.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
}

.label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.spent {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--warning);
}

.positive {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--success);
}

.negative {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--error);
}

.progressBar {
  width: 100%;
  height: 8px;
  background-color: var(--bg-tertiary);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 24px;
}

.progress {
  height: 100%;
  background: linear-gradient(90deg, var(--success), var(--warning));
  transition: width 0.3s ease;
}

.form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.form select,
.form input {
  flex: 1;
  min-width: 120px;
  padding: 10px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.expenses {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.expenseItem {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--bg-primary);
  border-left: 4px solid var(--accent);
  border-radius: 4px;
}

.category {
  font-size: 0.875rem;
  color: var(--text-secondary);
  text-transform: capitalize;
  margin-bottom: 4px;
}

.description {
  font-weight: 600;
  color: var(--text-primary);
}

.right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.amount {
  font-weight: 700;
  color: var(--accent);
  min-width: 60px;
  text-align: right;
}

.deleteBtn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--error);
  padding: 4px 8px;
  border-radius: 4px;
  transition: var(--transition);
}

.deleteBtn:hover {
  background-color: rgba(239, 68, 68, 0.1);
}

@media (max-width: 640px) {
  .summary {
    grid-template-columns: 1fr;
  }

  .form {
    flex-direction: column;
  }

  .form select,
  .form input {
    min-width: 100%;
  }
}
```

### Step 4: Add to Trip Details Page

```javascript
// src/pages/TripDetails.jsx
import { ExpenseTracker } from '../components/ExpenseTracker';
import { useTrips } from '../context/TripsContext';

export const TripDetailsPage = () => {
  const { tripId } = useParams();
  const { getTripById, updateTrip, addExpense, removeExpense } = useTrips();
  const trip = getTripById(tripId);

  // ... existing code ...

  return (
    <div className={styles.container}>
      {/* ... existing content ... */}

      {/* NEW: Add expense tracker */}
      <section className={styles.expenseSection}>
        <h2>Budget & Expenses</h2>
        <ExpenseTracker
          trip={trip}
          onAddExpense={(expense) => addExpense(tripId, expense)}
          onRemoveExpense={(expenseId) => removeExpense(tripId, expenseId)}
        />
      </section>

      {/* ... rest of page ... */}
    </div>
  );
};
```

### Step 5: Test It

1. Create a trip
2. View trip details
3. Add a budget
4. Add expenses
5. See budget update
6. Delete expenses
7. Refresh page (should persist)

---

## 🎨 Feature Development Workflow

For any new feature, follow this pattern:

```
1. Plan
   ├── Define what feature does
   ├── Design data structure
   └── Sketch UI

2. Backend/Data
   ├── Update context/API
   ├── Add methods
   └── Handle persistence

3. UI Components
   ├── Create component
   ├── Add styling
   └── Handle interactions

4. Integration
   ├── Add to pages
   ├── Connect to data
   └── Test all flows

5. Polish
   ├── Error handling
   ├── Loading states
   ├── Responsive design
   └── Accessibility

6. Test
   ├── Manual testing
   ├── Edge cases
   ├── Different devices
   └── Browser compatibility
```

---

## 📊 Feature Complexity Levels

### Level 1: Easy (2-3 hours)
- Rating system
- Trip tags/categories
- Search trips
- Sort trips
- Trip duplication

### Level 2: Medium (4-6 hours)
- Budget tracking (like example above)
- Packing checklist
- Trip notes sections
- Photo upload
- Trip sharing via URL

### Level 3: Hard (8+ hours)
- Real-time collaboration
- Interactive map
- Itinerary scheduling
- Activity recommendations
- Social features

---

## 🛠️ Common Patterns

### Pattern 1: Add Data to Trip

```javascript
// 1. Update context
const addTag = useCallback((tripId, tag) => {
  setTrips(prev =>
    prev.map(trip =>
      trip.id === tripId
        ? { ...trip, tags: [...trip.tags, tag] }
        : trip
    )
  );
}, []);

// 2. Create component
<TagInput onAddTag={(tag) => addTag(tripId, tag)} />

// 3. Add to page
<TagInput onAddTag={handleAddTag} />
```

### Pattern 2: Fetch External Data

```javascript
// 1. Create API function
const getActivities = async (city) => {
  const response = await axios.get(`/api/activities?city=${city}`);
  return response.data;
};

// 2. Use with useFetch hook
const { data: activities } = useFetch(url);

// 3. Display in UI
{activities?.map(activity => (
  <ActivityCard key={activity.id} activity={activity} />
))}
```

### Pattern 3: Toggle Feature

```javascript
// 1. Add to state
const [showExpenses, setShowExpenses] = useState(false);

// 2. Add button
<Button onClick={() => setShowExpenses(!showExpenses)}>
  {showExpenses ? 'Hide' : 'Show'} Expenses
</Button>

// 3. Conditional render
{showExpenses && <ExpenseTracker trip={trip} />}
```

---

## 💡 Pro Tips for Adding Features

1. **Start small** - Add simplest version first
2. **Test thoroughly** - Edge cases matter
3. **Keep data structure clean** - Refactor as needed
4. **Use TypeScript** - Catch bugs early (optional)
5. **Write comments** - Explain complex logic
6. **Get feedback** - Users find issues you miss
7. **Plan before coding** - Design saves time
8. **Make it performant** - Users hate slow apps
9. **Mobile first** - Design for small screens
10. **Document** - Future you will thank you

---

## 📚 Feature Ideas with Difficulty

| Feature | Difficulty | Time | API Needed |
|---------|-----------|------|-----------|
| Trip ratings | ⭐ Easy | 1h | No |
| Packing list | ⭐ Easy | 2h | No |
| Expense tracker | ⭐⭐ Medium | 4h | No |
| Photo gallery | ⭐⭐ Medium | 4h | Yes (upload) |
| Activity finder | ⭐⭐⭐ Hard | 8h | Yes |
| Collaborative trips | ⭐⭐⭐ Hard | 12h | Yes |
| Mobile app | ⭐⭐⭐⭐ Very Hard | 40h+ | Yes |

---

## 🚀 Next Feature Ideas

Pick one and build it:

1. **Trip Status** - Upcoming/Current/Past with auto-transition
2. **Weather Forecast** - Show 7-day forecast for trip
3. **Currency Converter** - Show prices in home currency
4. **Quick Notes** - Add quick text snippets to trips
5. **Trip Templates** - Save as template, create similar trips
6. **Estimated Costs** - Suggest budget based on location
7. **Visa Requirements** - Show visa info for countries
8. **Public Trips** - Share trips with other users
9. **Favorites** - Mark cities as favorites
10. **Trip Statistics** - Show metrics about your trips

---

## 🎯 Your Feature Checklist

When adding a new feature:

- [ ] Understand requirements clearly
- [ ] Design data structure
- [ ] Plan UI mockups
- [ ] Update context/API
- [ ] Create components
- [ ] Add styling
- [ ] Test all features
- [ ] Handle errors
- [ ] Add loading states
- [ ] Test on mobile
- [ ] Document code
- [ ] Get user feedback

---

**Happy building! 🚀**

Start with the expense tracker example above, then build your own features!
